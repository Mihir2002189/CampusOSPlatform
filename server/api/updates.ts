import { Router } from 'express';
import { adminDb, verifyFirebaseToken, requireRole } from '../firebase-admin';

const router = Router();

// Get all company updates for the news ticker
router.get('/', async (req, res) => {
  try {
    const { limit = 20, offset = 0 } = req.query;
    
    const updatesSnapshot = await adminDb
      .collection('companyUpdates')
      .orderBy('date', 'desc')
      .limit(Number(limit))
      .offset(Number(offset))
      .get();

    const updates = updatesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(updates);
  } catch (error) {
    console.error('Get updates error:', error);
    res.status(500).json({ error: 'Failed to fetch company updates' });
  }
});

// Get recent updates (last 7 days)
router.get('/recent', async (req, res) => {
  try {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const updatesSnapshot = await adminDb
      .collection('companyUpdates')
      .where('date', '>=', oneWeekAgo)
      .orderBy('date', 'desc')
      .get();

    const updates = updatesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(updates);
  } catch (error) {
    console.error('Get recent updates error:', error);
    res.status(500).json({ error: 'Failed to fetch recent updates' });
  }
});

// Create a new company update (companies only)
router.post('/', verifyFirebaseToken, requireRole(['company']), async (req, res) => {
  try {
    const { companyName, title, description, link, type = 'general' } = req.body;

    if (!companyName || !title || !description) {
      return res.status(400).json({ 
        error: 'Company name, title, and description are required' 
      });
    }

    const updateData = {
      companyName,
      title,
      description,
      link: link || null,
      type, // general, job, internship, hackathon, etc.
      date: new Date(),
      authorId: req.user.uid,
      status: 'published'
    };

    const docRef = await adminDb.collection('companyUpdates').add(updateData);

    res.status(201).json({
      id: docRef.id,
      message: 'Company update created successfully',
      ...updateData
    });
  } catch (error) {
    console.error('Create update error:', error);
    res.status(500).json({ error: 'Failed to create company update' });
  }
});

// Update a company update (author or admin only)
router.put('/:id', verifyFirebaseToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { companyName, title, description, link, type, status } = req.body;

    // Get the existing update
    const updateDoc = await adminDb.collection('companyUpdates').doc(id).get();
    
    if (!updateDoc.exists) {
      return res.status(404).json({ error: 'Update not found' });
    }

    const existingUpdate = updateDoc.data();
    
    // Check if user is the author or has admin role
    const userDoc = await adminDb.collection('users').doc(req.user.uid).get();
    const userData = userDoc.data();
    
    if (existingUpdate?.authorId !== req.user.uid && userData?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized to edit this update' });
    }

    const updateData: any = {
      updatedAt: new Date()
    };

    if (companyName) updateData.companyName = companyName;
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (link !== undefined) updateData.link = link;
    if (type) updateData.type = type;
    if (status) updateData.status = status;

    await adminDb.collection('companyUpdates').doc(id).update(updateData);

    res.json({ 
      message: 'Update modified successfully',
      id,
      ...updateData
    });
  } catch (error) {
    console.error('Update modification error:', error);
    res.status(500).json({ error: 'Failed to update company update' });
  }
});

// Delete a company update (author or admin only)
router.delete('/:id', verifyFirebaseToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Get the existing update
    const updateDoc = await adminDb.collection('companyUpdates').doc(id).get();
    
    if (!updateDoc.exists) {
      return res.status(404).json({ error: 'Update not found' });
    }

    const existingUpdate = updateDoc.data();
    
    // Check if user is the author or has admin role
    const userDoc = await adminDb.collection('users').doc(req.user.uid).get();
    const userData = userDoc.data();
    
    if (existingUpdate?.authorId !== req.user.uid && userData?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized to delete this update' });
    }

    await adminDb.collection('companyUpdates').doc(id).delete();

    res.json({ message: 'Update deleted successfully' });
  } catch (error) {
    console.error('Delete update error:', error);
    res.status(500).json({ error: 'Failed to delete company update' });
  }
});

// Get updates by company (for company dashboard)
router.get('/company/:companyId', verifyFirebaseToken, async (req, res) => {
  try {
    const { companyId } = req.params;
    
    const updatesSnapshot = await adminDb
      .collection('companyUpdates')
      .where('authorId', '==', companyId)
      .orderBy('date', 'desc')
      .get();

    const updates = updatesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(updates);
  } catch (error) {
    console.error('Get company updates error:', error);
    res.status(500).json({ error: 'Failed to fetch company updates' });
  }
});

export default router;