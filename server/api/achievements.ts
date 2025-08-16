import { Router } from 'express';
import { adminDb, verifyFirebaseToken, requireRole } from '../firebase-admin';

const router = Router();

// Get user achievements and progress
router.get('/:userId', verifyFirebaseToken, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Users can only access their own achievements unless they're admin
    const userDoc = await adminDb.collection('users').doc(req.user.uid).get();
    const userData = userDoc.data();
    
    if (userId !== req.user.uid && userData?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized to view these achievements' });
    }

    const achievementDoc = await adminDb.collection('achievements').doc(userId).get();
    
    if (!achievementDoc.exists) {
      // Create default achievement record
      const defaultAchievements = {
        userId,
        badges: [],
        points: 0,
        level: 1,
        projectsCompleted: 0,
        skillsMastered: 0,
        companyConnections: 0,
        createdAt: new Date(),
        lastUpdated: new Date()
      };
      
      await adminDb.collection('achievements').doc(userId).set(defaultAchievements);
      return res.json(defaultAchievements);
    }

    res.json({ id: achievementDoc.id, ...achievementDoc.data() });
  } catch (error) {
    console.error('Get achievements error:', error);
    res.status(500).json({ error: 'Failed to fetch achievements' });
  }
});

// Update user achievements
router.patch('/:userId', verifyFirebaseToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { action, data } = req.body;
    
    // Users can only update their own achievements
    if (userId !== req.user.uid) {
      return res.status(403).json({ error: 'Unauthorized to update these achievements' });
    }

    const achievementDoc = await adminDb.collection('achievements').doc(userId).get();
    let currentData = achievementDoc.exists ? achievementDoc.data() : {
      userId,
      badges: [],
      points: 0,
      level: 1,
      projectsCompleted: 0,
      skillsMastered: 0,
      companyConnections: 0,
      createdAt: new Date()
    };

    switch (action) {
      case 'complete_project':
        currentData.projectsCompleted += 1;
        currentData.points += 100;
        currentData.badges = awardBadgeIfEligible(currentData, 'projects');
        break;
        
      case 'master_skill':
        currentData.skillsMastered += 1;
        currentData.points += 50;
        currentData.badges = awardBadgeIfEligible(currentData, 'skills');
        break;
        
      case 'company_connection':
        currentData.companyConnections += 1;
        currentData.points += 25;
        currentData.badges = awardBadgeIfEligible(currentData, 'connections');
        break;
        
      case 'custom_points':
        if (data && typeof data.points === 'number') {
          currentData.points += data.points;
        }
        break;
        
      default:
        return res.status(400).json({ error: 'Invalid action' });
    }

    // Calculate level based on points
    currentData.level = Math.floor(currentData.points / 500) + 1;
    currentData.lastUpdated = new Date();

    await adminDb.collection('achievements').doc(userId).set(currentData);

    res.json({ 
      message: 'Achievements updated successfully',
      ...currentData 
    });
  } catch (error) {
    console.error('Update achievements error:', error);
    res.status(500).json({ error: 'Failed to update achievements' });
  }
});

// Get leaderboard
router.get('/leaderboard/top', async (req, res) => {
  try {
    const { limit = 10, type = 'points' } = req.query;
    
    let orderBy = 'points';
    if (type === 'projects') orderBy = 'projectsCompleted';
    else if (type === 'skills') orderBy = 'skillsMastered';
    else if (type === 'level') orderBy = 'level';

    const achievementsSnapshot = await adminDb
      .collection('achievements')
      .orderBy(orderBy, 'desc')
      .limit(Number(limit))
      .get();

    const leaderboard = await Promise.all(
      achievementsSnapshot.docs.map(async (doc) => {
        const achievement = doc.data();
        const userDoc = await adminDb.collection('users').doc(achievement.userId).get();
        const userData = userDoc.data();
        
        return {
          userId: achievement.userId,
          displayName: userData?.displayName || 'Anonymous',
          role: userData?.role || 'student',
          points: achievement.points || 0,
          level: achievement.level || 1,
          projectsCompleted: achievement.projectsCompleted || 0,
          skillsMastered: achievement.skillsMastered || 0,
          companyConnections: achievement.companyConnections || 0,
          badges: achievement.badges || []
        };
      })
    );

    res.json(leaderboard);
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Get available badges
router.get('/badges/available', async (req, res) => {
  try {
    const badges = [
      { id: 'first_project', name: 'First Steps', description: 'Complete your first project', icon: '🎯', requirement: 'projects >= 1' },
      { id: 'project_master', name: 'Project Master', description: 'Complete 10 projects', icon: '🏆', requirement: 'projects >= 10' },
      { id: 'skill_explorer', name: 'Skill Explorer', description: 'Master your first skill', icon: '💻', requirement: 'skills >= 1' },
      { id: 'skill_champion', name: 'Skill Champion', description: 'Master 5 skills', icon: '⭐', requirement: 'skills >= 5' },
      { id: 'networker', name: 'Networker', description: 'Connect with 3 companies', icon: '🤝', requirement: 'connections >= 3' },
      { id: 'points_collector', name: 'Points Collector', description: 'Earn 1000 points', icon: '💎', requirement: 'points >= 1000' },
      { id: 'level_up', name: 'Level Up', description: 'Reach level 5', icon: '🚀', requirement: 'level >= 5' }
    ];

    res.json(badges);
  } catch (error) {
    console.error('Get badges error:', error);
    res.status(500).json({ error: 'Failed to fetch available badges' });
  }
});

// Helper function to award badges based on achievements
function awardBadgeIfEligible(achievements: any, category: string): string[] {
  const currentBadges = achievements.badges || [];
  const newBadges = [...currentBadges];

  // Project badges
  if (category === 'projects') {
    if (achievements.projectsCompleted >= 1 && !newBadges.includes('first_project')) {
      newBadges.push('first_project');
    }
    if (achievements.projectsCompleted >= 10 && !newBadges.includes('project_master')) {
      newBadges.push('project_master');
    }
  }

  // Skill badges
  if (category === 'skills') {
    if (achievements.skillsMastered >= 1 && !newBadges.includes('skill_explorer')) {
      newBadges.push('skill_explorer');
    }
    if (achievements.skillsMastered >= 5 && !newBadges.includes('skill_champion')) {
      newBadges.push('skill_champion');
    }
  }

  // Connection badges
  if (category === 'connections') {
    if (achievements.companyConnections >= 3 && !newBadges.includes('networker')) {
      newBadges.push('networker');
    }
  }

  // Points and level badges
  if (achievements.points >= 1000 && !newBadges.includes('points_collector')) {
    newBadges.push('points_collector');
  }
  
  if (achievements.level >= 5 && !newBadges.includes('level_up')) {
    newBadges.push('level_up');
  }

  return newBadges;
}

export default router;