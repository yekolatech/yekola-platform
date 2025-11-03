// backend/routes/instructorCourses.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

// GET /api/instructor/courses - Liste des cours de l'instructeur
router.get('/courses', authenticate, async (req, res) => {
  try {
    const courses = await Course.find({ instructor: req.user.id })
      .populate('category', 'name')
      .select('title shortDescription thumbnail status modulesCount enrollmentsCount rating createdAt');
    
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST /api/instructor/courses/draft - Créer un brouillon
router.post('/courses/draft', authenticate, upload.single('thumbnail'), async (req, res) => {
  try {
    const courseData = JSON.parse(req.body.data);
    
    const course = new Course({
      ...courseData,
      instructor: req.user.id,
      status: 'draft',
      thumbnail: req.file ? `/uploads/${req.file.filename}` : null
    });

    await course.save();
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/instructor/courses/:id/structure - Mettre à jour la structure
router.put('/courses/:id/structure', authenticate, async (req, res) => {
  try {
    const { modules } = req.body;
    
    const course = await Course.findOne({ 
      _id: req.params.id, 
      instructor: req.user.id 
    });

    if (!course) {
      return res.status(404).json({ error: 'Cours non trouvé' });
    }

    course.modules = modules;
    await course.save();

    res.json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/instructor/courses/:id/submit - Soumettre pour validation
router.post('/courses/:id/submit', authenticate, async (req, res) => {
  try {
    const course = await Course.findOne({ 
      _id: req.params.id, 
      instructor: req.user.id 
    });

    if (!course) {
      return res.status(404).json({ error: 'Cours non trouvé' });
    }

    // Validation des données obligatoires
    if (!course.title || !course.category || course.modules.length === 0) {
      return res.status(400).json({ error: 'Données incomplètes' });
    }

    course.status = 'review';
    course.submittedAt = new Date();
    await course.save();

    // Notification administrateur
    await notifyAdmins('Nouveau cours en attente de validation', {
      courseId: course._id,
      courseTitle: course.title,
      instructor: req.user.name
    });

    res.json({ message: 'Cours soumis pour validation' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;