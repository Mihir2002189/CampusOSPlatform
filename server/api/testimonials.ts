import { Router } from 'express';
import { adminDb, verifyFirebaseToken, requireRole } from '../firebase-admin';

const router = Router();

// Get all testimonials
router.get('/', async (req, res) => {
  try {
    const { type, limit = 10 } = req.query;
    
    let query = adminDb.collection('testimonials').where('approved', '==', true);
    
    if (type && ['student', 'mentor', 'company'].includes(type as string)) {
      query = query.where('type', '==', type);
    }
    
    const testimonialsSnapshot = await query
      .orderBy('createdAt', 'desc')
      .limit(Number(limit))
      .get();

    const testimonials = testimonialsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(testimonials);
  } catch (error) {
    console.error('Get testimonials error:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// Create a new testimonial
router.post('/', verifyFirebaseToken, async (req, res) => {
  try {
    const { name, role, message, type, rating = 5 } = req.body;

    if (!name || !message || !type) {
      return res.status(400).json({ 
        error: 'Name, message, and type are required' 
      });
    }

    if (!['student', 'mentor', 'company'].includes(type)) {
      return res.status(400).json({ 
        error: 'Type must be student, mentor, or company' 
      });
    }

    const testimonialData = {
      name,
      role: role || '',
      message,
      type,
      rating: Math.min(Math.max(rating, 1), 5), // Ensure rating is between 1-5
      authorId: req.user.uid,
      createdAt: new Date(),
      approved: false, // Requires admin approval
      featured: false
    };

    const docRef = await adminDb.collection('testimonials').add(testimonialData);

    res.status(201).json({
      id: docRef.id,
      message: 'Testimonial submitted successfully and pending approval',
      ...testimonialData
    });
  } catch (error) {
    console.error('Create testimonial error:', error);
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
});

// Approve testimonial (admin only)
router.patch('/:id/approve', verifyFirebaseToken, requireRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { featured = false } = req.body;

    await adminDb.collection('testimonials').doc(id).update({
      approved: true,
      featured,
      approvedAt: new Date(),
      approvedBy: req.user.uid
    });

    res.json({ message: 'Testimonial approved successfully' });
  } catch (error) {
    console.error('Approve testimonial error:', error);
    res.status(500).json({ error: 'Failed to approve testimonial' });
  }
});

// Get pending testimonials (admin only)
router.get('/pending', verifyFirebaseToken, requireRole(['admin']), async (req, res) => {
  try {
    const testimonialsSnapshot = await adminDb
      .collection('testimonials')
      .where('approved', '==', false)
      .orderBy('createdAt', 'desc')
      .get();

    const testimonials = testimonialsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(testimonials);
  } catch (error) {
    console.error('Get pending testimonials error:', error);
    res.status(500).json({ error: 'Failed to fetch pending testimonials' });
  }
});

// Update testimonial (author or admin only)
router.put('/:id', verifyFirebaseToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, message, rating } = req.body;

    const testimonialDoc = await adminDb.collection('testimonials').doc(id).get();
    
    if (!testimonialDoc.exists) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }

    const existingTestimonial = testimonialDoc.data();
    
    // Check if user is the author or admin
    const userDoc = await adminDb.collection('users').doc(req.user.uid).get();
    const userData = userDoc.data();
    
    if (existingTestimonial?.authorId !== req.user.uid && userData?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized to edit this testimonial' });
    }

    const updateData: any = {
      updatedAt: new Date()
    };

    if (name) updateData.name = name;
    if (role) updateData.role = role;
    if (message) updateData.message = message;
    if (rating) updateData.rating = Math.min(Math.max(rating, 1), 5);

    // Reset approval if content changed and user is not admin
    if ((name || message) && userData?.role !== 'admin') {
      updateData.approved = false;
      updateData.featured = false;
    }

    await adminDb.collection('testimonials').doc(id).update(updateData);

    res.json({ 
      message: 'Testimonial updated successfully',
      id,
      ...updateData
    });
  } catch (error) {
    console.error('Update testimonial error:', error);
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
});

// Delete testimonial (author or admin only)
router.delete('/:id', verifyFirebaseToken, async (req, res) => {
  try {
    const { id } = req.params;

    const testimonialDoc = await adminDb.collection('testimonials').doc(id).get();
    
    if (!testimonialDoc.exists) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }

    const existingTestimonial = testimonialDoc.data();
    
    // Check if user is the author or admin
    const userDoc = await adminDb.collection('users').doc(req.user.uid).get();
    const userData = userDoc.data();
    
    if (existingTestimonial?.authorId !== req.user.uid && userData?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized to delete this testimonial' });
    }

    await adminDb.collection('testimonials').doc(id).delete();

    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    console.error('Delete testimonial error:', error);
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

export default router;