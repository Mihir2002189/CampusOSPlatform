import { Router } from 'express';
import { adminDb, verifyFirebaseToken } from '../firebase-admin';

const router = Router();

// Get user skills and progress
router.get('/user/:userId', verifyFirebaseToken, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Users can only view their own skills unless they're admin
    const userDoc = await adminDb.collection('users').doc(req.user.uid).get();
    const userData = userDoc.data();
    
    if (userId !== req.user.uid && userData?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized to view these skills' });
    }

    const skillsSnapshot = await adminDb
      .collection('userSkills')
      .where('userId', '==', userId)
      .get();

    const skills = skillsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(skills);
  } catch (error) {
    console.error('Get user skills error:', error);
    res.status(500).json({ error: 'Failed to fetch user skills' });
  }
});

// Get available skill tracks
router.get('/tracks', async (req, res) => {
  try {
    const skillTracks = [
      {
        id: 'web_development',
        name: 'Web Development',
        description: 'Master modern web development with React, Node.js, and databases',
        skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'Databases'],
        difficulty: 'Beginner to Advanced',
        duration: '12 weeks',
        category: 'programming'
      },
      {
        id: 'data_science',
        name: 'Data Science',
        description: 'Learn data analysis, machine learning, and visualization',
        skills: ['Python', 'Pandas', 'Machine Learning', 'Data Visualization', 'Statistics'],
        difficulty: 'Intermediate',
        duration: '16 weeks',
        category: 'data'
      },
      {
        id: 'mobile_development',
        name: 'Mobile Development',
        description: 'Build mobile apps for iOS and Android',
        skills: ['React Native', 'Flutter', 'iOS Development', 'Android Development'],
        difficulty: 'Intermediate',
        duration: '14 weeks',
        category: 'programming'
      },
      {
        id: 'ui_ux_design',
        name: 'UI/UX Design',
        description: 'Design beautiful and user-friendly interfaces',
        skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
        difficulty: 'Beginner',
        duration: '10 weeks',
        category: 'design'
      }
    ];

    res.json(skillTracks);
  } catch (error) {
    console.error('Get skill tracks error:', error);
    res.status(500).json({ error: 'Failed to fetch skill tracks' });
  }
});

// Start or update skill progress
router.post('/progress', verifyFirebaseToken, async (req, res) => {
  try {
    const { skillId, skillName, progress = 0, trackId } = req.body;

    if (!skillId || !skillName) {
      return res.status(400).json({ error: 'Skill ID and name are required' });
    }

    const skillData = {
      userId: req.user.uid,
      skillId,
      skillName,
      progress: Math.min(Math.max(progress, 0), 100), // Ensure 0-100
      trackId: trackId || null,
      startedAt: new Date(),
      lastUpdated: new Date(),
      completed: progress >= 100
    };

    // Check if skill already exists for user
    const existingSkillSnapshot = await adminDb
      .collection('userSkills')
      .where('userId', '==', req.user.uid)
      .where('skillId', '==', skillId)
      .get();

    if (!existingSkillSnapshot.empty) {
      // Update existing skill
      const docRef = existingSkillSnapshot.docs[0].ref;
      const updateData = {
        progress: skillData.progress,
        lastUpdated: skillData.lastUpdated,
        completed: skillData.completed
      };
      
      await docRef.update(updateData);
      
      res.json({
        id: existingSkillSnapshot.docs[0].id,
        message: 'Skill progress updated successfully',
        ...updateData
      });
    } else {
      // Create new skill entry
      const docRef = await adminDb.collection('userSkills').add(skillData);
      
      res.status(201).json({
        id: docRef.id,
        message: 'Skill progress started successfully',
        ...skillData
      });
    }
  } catch (error) {
    console.error('Update skill progress error:', error);
    res.status(500).json({ error: 'Failed to update skill progress' });
  }
});

// Get skill leaderboard
router.get('/leaderboard/:skillId', async (req, res) => {
  try {
    const { skillId } = req.params;
    const { limit = 10 } = req.query;

    const skillsSnapshot = await adminDb
      .collection('userSkills')
      .where('skillId', '==', skillId)
      .orderBy('progress', 'desc')
      .limit(Number(limit))
      .get();

    const leaderboard = await Promise.all(
      skillsSnapshot.docs.map(async (doc) => {
        const skill = doc.data();
        const userDoc = await adminDb.collection('users').doc(skill.userId).get();
        const userData = userDoc.data();
        
        return {
          userId: skill.userId,
          displayName: userData?.displayName || 'Anonymous',
          progress: skill.progress,
          completed: skill.completed,
          startedAt: skill.startedAt
        };
      })
    );

    res.json(leaderboard);
  } catch (error) {
    console.error('Get skill leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch skill leaderboard' });
  }
});

export default router;