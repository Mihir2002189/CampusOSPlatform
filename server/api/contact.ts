import { Router } from 'express';
import { adminDb } from '../firebase-admin';

const router = Router();

// Note: SendGrid email functionality will be added when API key is properly configured

// Submit contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, message, type = 'general', company } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ 
        error: 'Name, email, and message are required' 
      });
    }

    const contactData = {
      name,
      email,
      message,
      type, // general, support, partnership, feedback
      company: company || null,
      submittedAt: new Date(),
      status: 'new', // new, in_progress, resolved
      ipAddress: req.ip || 'unknown'
    };

    const docRef = await adminDb.collection('contacts').add(contactData);

    // Email notifications will be implemented when SendGrid is properly configured
    console.log('Contact form submitted:', { name, email, type });

    res.status(201).json({
      id: docRef.id,
      message: 'Contact form submitted successfully. We will get back to you soon!',
      ...contactData
    });
  } catch (error) {
    console.error('Contact form submission error:', error);
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
});

// Get contact submissions (admin only - to be implemented with auth)
router.get('/', async (req, res) => {
  try {
    const { status, limit = 50 } = req.query;
    
    let query = adminDb.collection('contacts');
    
    if (status && ['new', 'in_progress', 'resolved'].includes(status as string)) {
      query = query.where('status', '==', status);
    }
    
    const contactsSnapshot = await query
      .orderBy('submittedAt', 'desc')
      .limit(Number(limit))
      .get();

    const contacts = contactsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(contacts);
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ error: 'Failed to fetch contact submissions' });
  }
});

export default router;