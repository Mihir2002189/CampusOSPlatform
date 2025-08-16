import { Router } from 'express';
import { adminDb, verifyFirebaseToken, requireRole } from '../firebase-admin';

const router = Router();

// Get user projects
router.get('/user/:userId', verifyFirebaseToken, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Users can only view their own projects unless they're admin
    const userDoc = await adminDb.collection('users').doc(req.user.uid).get();
    const userData = userDoc.data();
    
    if (userId !== req.user.uid && userData?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized to view these projects' });
    }

    const projectsSnapshot = await adminDb
      .collection('projects')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .get();

    const projects = projectsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(projects);
  } catch (error) {
    console.error('Get user projects error:', error);
    res.status(500).json({ error: 'Failed to fetch user projects' });
  }
});

// Create a new project
router.post('/', verifyFirebaseToken, async (req, res) => {
  try {
    const { title, description, technologies, githubUrl, liveUrl, category, status = 'in_progress' } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const projectData = {
      title,
      description,
      technologies: technologies || [],
      githubUrl: githubUrl || null,
      liveUrl: liveUrl || null,
      category: category || 'general',
      status, // in_progress, completed, paused
      userId: req.user.uid,
      createdAt: new Date(),
      updatedAt: new Date(),
      likes: 0,
      views: 0
    };

    const docRef = await adminDb.collection('projects').add(projectData);

    res.status(201).json({
      id: docRef.id,
      message: 'Project created successfully',
      ...projectData
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// Get all public projects
router.get('/public', async (req, res) => {
  try {
    const { category, limit = 20, offset = 0 } = req.query;
    
    let query = adminDb.collection('projects').where('status', '==', 'completed');
    
    if (category && category !== 'all') {
      query = query.where('category', '==', category);
    }
    
    const projectsSnapshot = await query
      .orderBy('createdAt', 'desc')
      .limit(Number(limit))
      .offset(Number(offset))
      .get();

    const projects = await Promise.all(
      projectsSnapshot.docs.map(async (doc) => {
        const project = doc.data();
        const userDoc = await adminDb.collection('users').doc(project.userId).get();
        const userData = userDoc.data();
        
        return {
          id: doc.id,
          ...project,
          author: {
            displayName: userData?.displayName || 'Anonymous',
            role: userData?.role || 'student'
          }
        };
      })
    );

    res.json(projects);
  } catch (error) {
    console.error('Get public projects error:', error);
    res.status(500).json({ error: 'Failed to fetch public projects' });
  }
});

// Update project
router.put('/:id', verifyFirebaseToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, technologies, githubUrl, liveUrl, category, status } = req.body;

    const projectDoc = await adminDb.collection('projects').doc(id).get();
    
    if (!projectDoc.exists) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const existingProject = projectDoc.data();
    
    // Check if user owns the project
    if (existingProject?.userId !== req.user.uid) {
      return res.status(403).json({ error: 'Unauthorized to edit this project' });
    }

    const updateData: any = { updatedAt: new Date() };

    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (technologies) updateData.technologies = technologies;
    if (githubUrl !== undefined) updateData.githubUrl = githubUrl;
    if (liveUrl !== undefined) updateData.liveUrl = liveUrl;
    if (category) updateData.category = category;
    if (status) updateData.status = status;

    await adminDb.collection('projects').doc(id).update(updateData);

    res.json({ 
      message: 'Project updated successfully',
      id,
      ...updateData
    });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

export default router;