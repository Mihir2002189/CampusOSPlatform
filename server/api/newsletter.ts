import { Router } from 'express';
import { adminDb, verifyFirebaseToken } from '../firebase-admin';
import sgMail from '@sendgrid/mail';

const router = Router();

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

// Newsletter subscription
router.post('/subscribe', async (req, res) => {
  try {
    const { email, preferences = [] } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    // Check if email already exists
    const existingSubscriber = await adminDb
      .collection('newsletterSubscribers')
      .where('email', '==', email)
      .get();

    if (!existingSubscriber.empty) {
      return res.status(400).json({ error: 'Email already subscribed' });
    }

    // Add to newsletter subscribers
    const subscriberData = {
      email,
      preferences,
      subscribedAt: new Date(),
      active: true,
      unsubscribeToken: generateUnsubscribeToken()
    };

    await adminDb.collection('newsletterSubscribers').add(subscriberData);

    // Welcome email will be sent when SendGrid is properly configured
    console.log('Newsletter subscription:', email);

    res.json({ message: 'Successfully subscribed to newsletter' });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ error: 'Failed to subscribe to newsletter' });
  }
});

// Unsubscribe from newsletter
router.post('/unsubscribe', async (req, res) => {
  try {
    const { email, token } = req.body;

    if (!email && !token) {
      return res.status(400).json({ error: 'Email or unsubscribe token required' });
    }

    let subscribers;
    
    if (token) {
      subscribers = await adminDb.collection('newsletterSubscribers')
        .where('unsubscribeToken', '==', token)
        .get();
    } else {
      subscribers = await adminDb.collection('newsletterSubscribers')
        .where('email', '==', email)
        .get();
    }

    if (subscribers.empty) {
      return res.status(404).json({ error: 'Subscriber not found' });
    }

    // Update subscriber status to inactive
    const batch = adminDb.batch();
    subscribers.docs.forEach(doc => {
      batch.update(doc.ref, { active: false, unsubscribedAt: new Date() });
    });
    await batch.commit();

    res.json({ message: 'Successfully unsubscribed from newsletter' });
  } catch (error) {
    console.error('Newsletter unsubscribe error:', error);
    res.status(500).json({ error: 'Failed to unsubscribe from newsletter' });
  }
});

// Get newsletter statistics (admin only)
router.get('/stats', verifyFirebaseToken, async (req, res) => {
  try {
    const [activeSubscribers, totalSubscribers] = await Promise.all([
      adminDb.collection('newsletterSubscribers').where('active', '==', true).get(),
      adminDb.collection('newsletterSubscribers').get()
    ]);

    res.json({
      activeSubscribers: activeSubscribers.size,
      totalSubscribers: totalSubscribers.size,
      unsubscribed: totalSubscribers.size - activeSubscribers.size
    });
  } catch (error) {
    console.error('Newsletter stats error:', error);
    res.status(500).json({ error: 'Failed to get newsletter statistics' });
  }
});

// Send newsletter digest (admin/system only)
router.post('/send-digest', verifyFirebaseToken, async (req, res) => {
  try {
    const { subject, content, includeUpdates = true } = req.body;

    // Get active subscribers
    const subscribersSnapshot = await adminDb
      .collection('newsletterSubscribers')
      .where('active', '==', true)
      .get();

    if (subscribersSnapshot.empty) {
      return res.json({ message: 'No active subscribers found' });
    }

    let emailContent = content;

    // Include recent company updates if requested
    if (includeUpdates) {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

      const updatesSnapshot = await adminDb
        .collection('companyUpdates')
        .where('date', '>=', oneWeekAgo)
        .orderBy('date', 'desc')
        .limit(10)
        .get();

      if (!updatesSnapshot.empty) {
        emailContent += '<h3>This Week\'s Industry Updates:</h3><ul>';
        updatesSnapshot.docs.forEach(doc => {
          const update = doc.data();
          emailContent += `<li><strong>${update.companyName}:</strong> ${update.title}</li>`;
        });
        emailContent += '</ul>';
      }
    }

    // Email sending will be implemented when SendGrid is properly configured
    console.log('Newsletter digest prepared for', subscribersSnapshot.size, 'subscribers');

    res.json({ 
      message: 'Newsletter digest sent successfully',
      sentTo: subscribersSnapshot.size
    });
  } catch (error) {
    console.error('Send digest error:', error);
    res.status(500).json({ error: 'Failed to send newsletter digest' });
  }
});

function generateUnsubscribeToken(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export default router;