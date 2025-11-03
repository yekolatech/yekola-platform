// Imports
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Data
const users = [
  {
    id: '1',
    email: 'superadmin@yekola.online',
    password: 'admin123',
    firstName: 'Super',
    lastName: 'Admin',
    role: 'super_admin',
    isActive: true,
    createdAt: '2024-01-01',
    lastLogin: '2024-10-29'
  },
  {
    id: '2',
    email: 'instructor@yekola.online',
    password: 'admin123',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'instructor',
    approvalStatus: 'approved',
    isActive: true,
    createdAt: '2024-02-15',
    lastLogin: '2024-10-28'
  },
  {
    id: '3',
    email: 'student@yekola.online',
    password: 'admin123',
    firstName: 'John',
    lastName: 'Doe',
    role: 'student',
    isActive: true,
    createdAt: '2024-03-10',
    lastLogin: '2024-10-29'
  },
  {
    id: '4',
    email: 'sarah.wilson@email.com',
    password: 'admin123',
    firstName: 'Sarah',
    lastName: 'Wilson',
    role: 'student',
    isActive: true,
    createdAt: '2024-03-05',
    lastLogin: '2024-10-27'
  },
  {
    id: '5',
    email: 'mike.johnson@email.com',
    password: 'admin123',
    firstName: 'Mike',
    lastName: 'Johnson',
    role: 'instructor',
    approvalStatus: 'pending', // EN ATTENTE
    isActive: true,
    createdAt: '2024-01-10',
    lastLogin: '2024-10-26'
  },
  {
    id: '6',
    email: 'support@yekola.online',
    password: 'admin123',
    firstName: 'Jean',
    lastName: 'Support',
    role: 'support_admin',
    isActive: true,
    createdAt: '2024-10-01',
    lastLogin: '2024-10-29'
  },
  {
    id: '7',
    email: 'content@yekola.online',
    password: 'admin123',
    firstName: 'Marie',
    lastName: 'Content',
    role: 'content_admin', 
    isActive: true,
    createdAt: '2024-10-01',
    lastLogin: '2024-10-29'
  },
  {
    id: '8',
    email: 'finance@yekola.online',
    password: 'admin123',
    firstName: 'Pierre',
    lastName: 'Finance',
    role: 'financial_admin',
    isActive: true,
    createdAt: '2024-10-01',
    lastLogin: '2024-10-29'
  },
    {
  id: '9',
  email: 'new.instructor@email.com',
  password: 'admin123',
  firstName: 'Sarah',
  lastName: 'Davis',
  role: 'instructor',
  approvalStatus: 'pending',
  isActive: false,
  createdAt: '2024-10-23',
  lastLogin: null
}
];

const courses = [
  {
    id: '1',
    title: 'Web Development Bootcamp',
    subtitle: 'Learn full-stack web development from scratch',
    description: 'Complete course covering HTML, CSS, JavaScript, Node.js, React, and MongoDB. Build real projects and deploy them.',
    price: 49.99,
    instructor: 'Jane Smith',
    instructorId: '2',
    thumbnail: null,
    language: 'English',
    level: 'beginner',
    category: 'Development',
    status: 'published',
    totalDuration: 1200,
    totalLectures: 45,
    averageRating: 4.5,
    totalStudents: 120,
    revenue: 5878.80,
    createdAt: '2024-01-15',
    lastUpdated: '2024-10-20'
  },
  {
    id: '2',
    title: 'Data Science Fundamentals',
    subtitle: 'Master data analysis and machine learning',
    description: 'Learn Python, pandas, numpy, matplotlib, and machine learning algorithms. Work with real datasets and build predictive models.',
    price: 59.99,
    instructor: 'Jane Smith',
    instructorId: '2',
    thumbnail: null,
    language: 'English',
    level: 'intermediate',
    category: 'Data Science',
    status: 'published',
    totalDuration: 900,
    totalLectures: 35,
    averageRating: 4.7,
    totalStudents: 85,
    revenue: 5099.15,
    createdAt: '2024-02-20',
    lastUpdated: '2024-10-18'
  },
  {
    id: '3',
    title: 'Mobile App Development with React Native',
    subtitle: 'Build iOS and Android apps with one codebase',
    description: 'Learn React Native to build cross-platform mobile applications. Includes Redux, navigation, and native modules.',
    price: 39.99,
    instructor: 'Mike Johnson',
    instructorId: '5',
    thumbnail: null,
    language: 'English',
    level: 'intermediate',
    category: 'Mobile Development',
    status: 'pending_approval',
    totalDuration: 600,
    totalLectures: 25,
    averageRating: 0,
    totalStudents: 0,
    revenue: 0,
    createdAt: '2024-03-10',
    lastUpdated: '2024-10-25'
  },
  {
    id: '4',
    title: 'Digital Marketing Mastery',
    subtitle: 'Grow your business online with proven strategies',
    description: 'Complete digital marketing strategy including SEO, social media marketing, email marketing, and content strategy.',
    price: 29.99,
    instructor: 'Jane Smith',
    instructorId: '2',
    thumbnail: null,
    language: 'English',
    level: 'beginner',
    category: 'Marketing',
    status: 'published',
    totalDuration: 480,
    totalLectures: 20,
    averageRating: 4.3,
    totalStudents: 200,
    revenue: 5998.00,
    createdAt: '2024-01-25',
    lastUpdated: '2024-10-22'
  },
  {
    id: '5',
    title: 'UI/UX Design Principles',
    subtitle: 'Design beautiful and user-friendly interfaces',
    description: 'Learn design principles, prototyping, user research, and design tools like Figma and Adobe XD.',
    price: 44.99,
    instructor: 'Mike Johnson',
    instructorId: '5',
    thumbnail: null,
    language: 'English',
    level: 'beginner',
    category: 'Design',
    status: 'published',
    totalDuration: 720,
    totalLectures: 30,
    averageRating: 4.6,
    totalStudents: 95,
    revenue: 4274.05,
    createdAt: '2024-04-15',
    lastUpdated: '2024-10-19'
  }
];

const enrollments = [
  {
    id: '1',
    studentId: '3',
    studentName: 'John Doe',
    courseId: '1',
    courseTitle: 'Web Development Bootcamp',
    enrolledAt: '2024-10-15',
    progressPercentage: 75,
    completedAt: null,
    lastActivity: '2024-10-28',
    status: 'active',
    grade: 'A-'
  },
  {
    id: '2',
    studentId: '3',
    studentName: 'John Doe',
    courseId: '2',
    courseTitle: 'Data Science Fundamentals',
    enrolledAt: '2024-10-14',
    progressPercentage: 45,
    completedAt: null,
    lastActivity: '2024-10-27',
    status: 'active',
    grade: null
  },
  {
    id: '3',
    studentId: '4',
    studentName: 'Sarah Wilson',
    courseId: '1',
    courseTitle: 'Web Development Bootcamp',
    enrolledAt: '2024-10-13',
    progressPercentage: 90,
    completedAt: null,
    lastActivity: '2024-10-29',
    status: 'active',
    grade: 'A'
  },
  {
    id: '4',
    studentId: '4',
    studentName: 'Sarah Wilson',
    courseId: '4',
    courseTitle: 'Digital Marketing Mastery',
    enrolledAt: '2024-10-12',
    progressPercentage: 100,
    completedAt: '2024-10-25',
    lastActivity: '2024-10-25',
    status: 'completed',
    grade: 'A+'
  },
  {
    id: '5',
    studentId: '3',
    studentName: 'John Doe',
    courseId: '5',
    courseTitle: 'UI/UX Design Principles',
    enrolledAt: '2024-10-20',
    progressPercentage: 25,
    completedAt: null,
    lastActivity: '2024-10-26',
    status: 'active',
    grade: null
  }
];

const transactions = [
  {
    id: '1',
    studentId: '3',
    studentName: 'John Doe',
    courseId: '1',
    courseTitle: 'Web Development Bootcamp',
    amount: 49.99,
    platformFee: 9.99,
    instructorRevenue: 40.00,
    currency: 'USD',
    paymentMethod: 'credit_card',
    status: 'completed',
    transactionId: 'txn_001',
    createdAt: '2024-10-15'
  },
  {
    id: '2',
    studentId: '3',
    studentName: 'John Doe',
    courseId: '2',
    courseTitle: 'Data Science Fundamentals',
    amount: 59.99,
    platformFee: 11.99,
    instructorRevenue: 48.00,
    currency: 'USD',
    paymentMethod: 'paypal',
    status: 'completed',
    transactionId: 'txn_002',
    createdAt: '2024-10-14'
  },
  {
    id: '3',
    studentId: '4',
    studentName: 'Sarah Wilson',
    courseId: '1',
    courseTitle: 'Web Development Bootcamp',
    amount: 49.99,
    platformFee: 9.99,
    instructorRevenue: 40.00,
    currency: 'USD',
    paymentMethod: 'credit_card',
    status: 'completed',
    transactionId: 'txn_003',
    createdAt: '2024-10-13'
  },
  {
    id: '4',
    studentId: '4',
    studentName: 'Sarah Wilson',
    courseId: '4',
    courseTitle: 'Digital Marketing Mastery',
    amount: 29.99,
    platformFee: 5.99,
    instructorRevenue: 24.00,
    currency: 'USD',
    paymentMethod: 'credit_card',
    status: 'completed',
    transactionId: 'txn_004',
    createdAt: '2024-10-12'
  },
  {
    id: '5',
    studentId: '3',
    studentName: 'John Doe',
    courseId: '5',
    courseTitle: 'UI/UX Design Principles',
    amount: 44.99,
    platformFee: 8.99,
    instructorRevenue: 36.00,
    currency: 'USD',
    paymentMethod: 'credit_card',
    status: 'completed',
    transactionId: 'txn_005',
    createdAt: '2024-10-20'
  }
];

const notifications = [
  {
    id: '1',
    title: 'New Student Enrollment',
    message: 'Sarah Wilson enrolled in Web Development Bootcamp',
    type: 'enrollment',
    read: false,
    createdAt: '2024-10-29 10:30:00'
  },
  {
    id: '2',
    title: 'Course Completed',
    message: 'Sarah Wilson completed Digital Marketing Mastery with grade A+',
    type: 'completion',
    read: false,
    createdAt: '2024-10-25 14:20:00'
  },
  {
    id: '3',
    title: 'New Payout Request',
    message: 'Jane Smith requested $1,250.00 payout',
    type: 'payout',
    read: true,
    createdAt: '2024-10-24 09:15:00'
  }
];

// Admin Roles and Permissions Structure
const adminRoles = {
  'super_admin': {
    name: 'Super Administrateur',
    permissions: ['*'] // Accès complet
  },
  'support_admin': {
    name: 'Administrateur Support',
    permissions: [
      'view_users',
      'view_courses', 
      'manage_enrollments',
      'view_financial',
      'view_settings'
    ]
  },
  'content_admin': {
    name: 'Administrateur Contenu',
    permissions: [
      'view_users',
      'manage_courses',
      'approve_courses',
      'view_enrollments'
    ]
  },
  'financial_admin': {
    name: 'Administrateur Financier', 
    permissions: [
      'view_users',
      'view_financial',
      'process_payouts',
      'view_transactions'
    ]
  }
};

// Permission middleware - DOIT ÊTRE DÉFINI AVANT D'ÊTRE UTILISÉ
const checkPermission = (permission) => {
  return (req, res, next) => {
    // Pour le moment, simulation - à remplacer par l'auth réelle
    const user = users.find(u => u.id === '1'); // Super admin par défaut
    const userPermissions = adminRoles[user.role]?.permissions || [];
    
    if (userPermissions.includes('*') || userPermissions.includes(permission)) {
      next();
    } else {
      res.status(403).json({
        success: false,
        message: 'Accès refusé: permissions insuffisantes'
      });
    }
  };
};

// ROUTES API--
// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Yekola API is running!',
    timestamp: new Date().toISOString()
  });
});

// Enhanced login with search functionality
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('Login attempt for:', email);
    
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    if (password !== user.password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Update last login
    user.lastLogin = new Date().toISOString().split('T')[0];

    const token = jwt.sign({ userId: user.id }, 'yekola_super_secret_key_2024', {
      expiresIn: '30d'
    });

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role
        },
        token
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Error logging in'
    });
  }
});

// Get current user
app.get('/api/auth/me', (req, res) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }

  try {
    const decoded = jwt.verify(token, 'yekola_super_secret_key_2024');
    const user = users.find(u => u.id === decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
});


// Enhanced platform overview with analytics
app.get('/api/admin/overview', checkPermission('view_dashboard'), (req, res) => {
  const totalRevenue = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const platformEarnings = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.platformFee, 0);

  // Weekly activity data for charts
  const weeklyActivity = [
    { day: 'Mon', enrollments: 12, revenue: 450 },
    { day: 'Tue', enrollments: 18, revenue: 620 },
    { day: 'Wed', enrollments: 15, revenue: 580 },
    { day: 'Thu', enrollments: 22, revenue: 780 },
    { day: 'Fri', enrollments: 19, revenue: 690 },
    { day: 'Sat', enrollments: 8, revenue: 320 },
    { day: 'Sun', enrollments: 5, revenue: 210 }
  ];

  // Popular courses
  const popularCourses = [...courses]
    .sort((a, b) => b.totalStudents - a.totalStudents)
    .slice(0, 5);

  res.json({
    success: true,
    data: {
      metrics: {
        totalUsers: users.length,
        totalCourses: courses.filter(c => c.status === 'published').length,
        totalEnrollments: enrollments.length,
        activeEnrollments: enrollments.filter(e => e.status === 'active').length,
        totalRevenue,
        platformEarnings,
        completionRate: Math.round((enrollments.filter(e => e.status === 'completed').length / enrollments.length) * 100)
      },
      weeklyActivity,
      popularCourses,
      recentUsers: users.slice(0, 5).map(user => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin
      }))
    }
  });
});

// Enhanced users with search and filters
app.get('/api/admin/users', checkPermission('view_users'), (req, res) => {
  const { page = 1, limit = 10, role, search, status } = req.query;
  
  let filteredUsers = [...users];

  // Filter by role
  if (role && role !== 'all') {
    filteredUsers = filteredUsers.filter(user => user.role === role);
  }

  // Filter by status
  if (status && status !== 'all') {
    const isActive = status === 'active';
    filteredUsers = filteredUsers.filter(user => user.isActive === isActive);
  }

  // Search functionality
  if (search) {
    const searchLower = search.toLowerCase();
    filteredUsers = filteredUsers.filter(user =>
      user.firstName.toLowerCase().includes(searchLower) ||
      user.lastName.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower) ||
      user.role.toLowerCase().includes(searchLower)
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  res.json({
    success: true,
    data: {
      users: paginatedUsers.map(user => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin
      })),
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredUsers.length / limit),
        totalUsers: filteredUsers.length,
        hasNext: endIndex < filteredUsers.length,
        hasPrev: page > 1
      }
    }
  });
});

// Update user
app.patch('/api/admin/users/:userId', checkPermission('manage_users'), (req, res) => {
  const { userId } = req.params;
  const { role, isActive } = req.body;

  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  if (role) user.role = role;
  if (isActive !== undefined) user.isActive = isActive;

  res.json({
    success: true,
    message: 'User updated successfully',
    data: { user }
  });
});

// Enhanced courses with search and filters
app.get('/api/admin/courses', checkPermission('view_courses'), (req, res) => {
  const { page = 1, limit = 10, status, search, category, level } = req.query;
  
  let filteredCourses = [...courses];

  // Filter by status
  if (status && status !== 'all') {
    filteredCourses = filteredCourses.filter(course => course.status === status);
  }

  // Filter by category
  if (category && category !== 'all') {
    filteredCourses = filteredCourses.filter(course => course.category === category);
  }

  // Filter by level
  if (level && level !== 'all') {
    filteredCourses = filteredCourses.filter(course => course.level === level);
  }

  // Search functionality
  if (search) {
    const searchLower = search.toLowerCase();
    filteredCourses = filteredCourses.filter(course =>
      course.title.toLowerCase().includes(searchLower) ||
      course.description.toLowerCase().includes(searchLower) ||
      course.instructor.toLowerCase().includes(searchLower) ||
      course.category.toLowerCase().includes(searchLower)
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedCourses = filteredCourses.slice(startIndex, endIndex);

  // Get unique categories and levels for filters
  const categories = [...new Set(courses.map(c => c.category))];
  const levels = [...new Set(courses.map(c => c.level))];

  res.json({
    success: true,
    data: {
      courses: paginatedCourses,
      filters: {
        categories,
        levels
      },
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredCourses.length / limit),
        totalCourses: filteredCourses.length,
        hasNext: endIndex < filteredCourses.length,
        hasPrev: page > 1
      }
    }
  });
});

// Update course
app.patch('/api/admin/courses/:courseId', checkPermission('manage_courses'), (req, res) => {
  const { courseId } = req.params;
  const updates = req.body;

  const course = courses.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'Course not found'
    });
  }

  Object.assign(course, updates);
  course.lastUpdated = new Date().toISOString().split('T')[0];

  res.json({
    success: true,
    message: 'Course updated successfully',
    data: { course }
  });
});

// Create course
app.post('/api/admin/courses', checkPermission('manage_courses'), (req, res) => {
  const { title, price, instructorId, category, level } = req.body;

  const newCourse = {
    id: (courses.length + 1).toString(),
    title,
    price: parseFloat(price) || 0,
    instructorId,
    instructor: 'New Instructor',
    category: category || 'Development',
    level: level || 'beginner',
    status: 'draft',
    totalStudents: 0,
    revenue: 0,
    createdAt: new Date().toISOString().split('T')[0],
    lastUpdated: new Date().toISOString().split('T')[0]
  };

  courses.push(newCourse);

  res.json({
    success: true,
    message: 'Course created successfully',
    data: { course: newCourse }
  });
});

// === SYSTÈME D'APPROBATION DES COURS === //

// Route pour les cours en attente d'approbation
app.get('/api/admin/courses/pending', checkPermission('approve_courses'), (req, res) => {
  const pendingCourses = courses.filter(course => course.status === 'pending_approval');
  
  res.json({
    success: true,
    data: {
      courses: pendingCourses,
      totalPending: pendingCourses.length
    }
  });
});

// Route d'approbation d'un cours
app.post('/api/admin/courses/:courseId/approve', checkPermission('approve_courses'), (req, res) => {
  const { courseId } = req.params;
  const { feedback } = req.body;
  
  const course = courses.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'Cours non trouvé'
    });
  }
  
  // Mettre à jour le statut
  course.status = 'published';
  course.approvedAt = new Date().toISOString().split('T')[0];
  course.approvedBy = req.user?.id || 'super_admin';
  course.feedback = feedback;
  
  res.json({
    success: true,
    message: 'Cours approuvé avec succès',
    data: { course }
  });
});

// Route de rejet d'un cours
app.post('/api/admin/courses/:courseId/reject', checkPermission('approve_courses'), (req, res) => {
  const { courseId } = req.params;
  const { reason } = req.body;
  
  const course = courses.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'Cours non trouvé'
    });
  }
  
  // Mettre à jour le statut
  course.status = 'rejected';
  course.rejectedAt = new Date().toISOString().split('T')[0];
  course.rejectedBy = req.user?.id || 'super_admin';
  course.rejectionReason = reason;
  
  res.json({
    success: true,
    message: 'Cours rejeté',
    data: { course }
  });
});

// Route pour les statistiques d'approbation
app.get('/api/admin/approval/stats', checkPermission('approve_courses'), (req, res) => {
  const totalCourses = courses.length;
  const pendingCourses = courses.filter(c => c.status === 'pending_approval').length;
  const approvedCourses = courses.filter(c => c.status === 'published').length;
  const rejectedCourses = courses.filter(c => c.status === 'rejected').length;
  
  res.json({
    success: true,
    data: {
      totalCourses,
      pendingCourses,
      approvedCourses,
      rejectedCourses,
      approvalRate: totalCourses > 0 ? Math.round((approvedCourses / totalCourses) * 100) : 0
    }
  });
});

// Enhanced financial overview
app.get('/api/admin/financial/overview', checkPermission('view_financial'), (req, res) => {
  const completedTransactions = transactions.filter(t => t.status === 'completed');
  const totalRevenue = completedTransactions.reduce((sum, t) => sum + t.amount, 0);
  const platformEarnings = completedTransactions.reduce((sum, t) => sum + t.platformFee, 0);
  const instructorPayouts = completedTransactions.reduce((sum, t) => sum + t.instructorRevenue, 0);

  // Revenue by category
  const revenueByCategory = courses.reduce((acc, course) => {
    acc[course.category] = (acc[course.category] || 0) + course.revenue;
    return acc;
  }, {});

  // Monthly revenue for charts
  const monthlyRevenue = [
    { month: 'Jan', revenue: 4500, students: 45 },
    { month: 'Feb', revenue: 5200, students: 52 },
    { month: 'Mar', revenue: 4800, students: 48 },
    { month: 'Apr', revenue: 6100, students: 61 },
    { month: 'May', revenue: 5800, students: 58 },
    { month: 'Jun', revenue: 7200, students: 72 },
    { month: 'Jul', revenue: 6900, students: 69 },
    { month: 'Aug', revenue: 7800, students: 78 },
    { month: 'Sep', revenue: 8100, students: 81 },
    { month: 'Oct', revenue: 7500, students: 75 }
  ];

  res.json({
    success: true,
    data: {
      metrics: {
        totalRevenue,
        platformEarnings,
        instructorPayouts,
        averageTransaction: totalRevenue / completedTransactions.length,
        refundRate: (transactions.filter(t => t.status === 'refunded').length / transactions.length) * 100
      },
      monthlyRevenue,
      revenueByCategory,
      recentTransactions: transactions.slice(0, 10),
      topPerformingCourses: [...courses].sort((a, b) => b.revenue - a.revenue).slice(0, 5)
    }
  });
});

// Enhanced enrollments with search and filters
app.get('/api/admin/enrollments', checkPermission('view_enrollments'), (req, res) => {
  const { page = 1, limit = 10, status, search } = req.query;
  
  let filteredEnrollments = [...enrollments];

  // Filter by status
  if (status && status !== 'all') {
    filteredEnrollments = filteredEnrollments.filter(enrollment => enrollment.status === status);
  }

  // Search functionality
  if (search) {
    const searchLower = search.toLowerCase();
    filteredEnrollments = filteredEnrollments.filter(enrollment =>
      enrollment.studentName.toLowerCase().includes(searchLower) ||
      enrollment.courseTitle.toLowerCase().includes(searchLower)
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedEnrollments = filteredEnrollments.slice(startIndex, endIndex);

  res.json({
    success: true,
    data: {
      enrollments: paginatedEnrollments,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredEnrollments.length / limit),
        totalEnrollments: filteredEnrollments.length,
        hasNext: endIndex < filteredEnrollments.length,
        hasPrev: page > 1
      }
    }
  });
});

// Update enrollment
app.patch('/api/admin/enrollments/:enrollmentId', checkPermission('manage_enrollments'), (req, res) => {
  const { enrollmentId } = req.params;
  const { progressPercentage, status, grade } = req.body;

  const enrollment = enrollments.find(e => e.id === enrollmentId);
  if (!enrollment) {
    return res.status(404).json({
      success: false,
      message: 'Enrollment not found'
    });
  }

  if (progressPercentage !== undefined) {
    enrollment.progressPercentage = progressPercentage;
    enrollment.lastActivity = new Date().toISOString().split('T')[0];
    
    if (progressPercentage === 100) {
      enrollment.status = 'completed';
      enrollment.completedAt = new Date().toISOString().split('T')[0];
    }
  }

  if (status) enrollment.status = status;
  if (grade) enrollment.grade = grade;

  res.json({
    success: true,
    message: 'Enrollment updated successfully',
    data: { enrollment }
  });
});


// === SYSTÈME DE GESTION DES CATÉGORIES === //

// Données initiales des catégories
let categories = [
  { id: '1', name: 'Development', description: 'Programming and development courses', isActive: true, createdAt: '2024-01-01', courseCount: 3 },
  { id: '2', name: 'Data Science', description: 'Data analysis and machine learning', isActive: true, createdAt: '2024-01-01', courseCount: 1 },
  { id: '3', name: 'Mobile Development', description: 'iOS and Android app development', isActive: true, createdAt: '2024-01-01', courseCount: 1 },
  { id: '4', name: 'Marketing', description: 'Digital marketing strategies', isActive: true, createdAt: '2024-01-01', courseCount: 1 },
  { id: '5', name: 'Design', description: 'UI/UX and graphic design', isActive: true, createdAt: '2024-01-01', courseCount: 1 }
];

// Get all categories
app.get('/api/admin/categories', checkPermission('manage_settings'), (req, res) => {
  res.json({
    success: true,
    data: {
      categories,
      totalCategories: categories.length,
      activeCategories: categories.filter(c => c.isActive).length
    }
  });
});

// Create new category
app.post('/api/admin/categories', checkPermission('manage_settings'), (req, res) => {
  const { name, description } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      message: 'Le nom de la catégorie est requis'
    });
  }

  const newCategory = {
    id: (categories.length + 1).toString(),
    name,
    description: description || '',
    isActive: true,
    createdAt: new Date().toISOString().split('T')[0],
    courseCount: 0
  };

  categories.push(newCategory);

  res.json({
    success: true,
    message: 'Catégorie créée avec succès',
    data: { category: newCategory }
  });
});

// Update category
app.put('/api/admin/categories/:categoryId', checkPermission('manage_settings'), (req, res) => {
  const { categoryId } = req.params;
  const { name, description, isActive } = req.body;
  
  const category = categories.find(c => c.id === categoryId);
  if (!category) {
    return res.status(404).json({
      success: false,
      message: 'Catégorie non trouvée'
    });
  }

  if (name) category.name = name;
  if (description !== undefined) category.description = description;
  if (isActive !== undefined) category.isActive = isActive;

  res.json({
    success: true,
    message: 'Catégorie mise à jour avec succès',
    data: { category }
  });
});

// Delete category (soft delete)
app.delete('/api/admin/categories/:categoryId', checkPermission('manage_settings'), (req, res) => {
  const { categoryId } = req.params;
  
  const categoryIndex = categories.findIndex(c => c.id === categoryId);
  if (categoryIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Catégorie non trouvée'
    });
  }

  // Vérifier si la catégorie est utilisée par des cours
  const categoryInUse = courses.some(course => course.category === categories[categoryIndex].name);
  if (categoryInUse) {
    return res.status(400).json({
      success: false,
      message: 'Impossible de supprimer cette catégorie car elle est utilisée par des cours'
    });
  }

  categories.splice(categoryIndex, 1);

  res.json({
    success: true,
    message: 'Catégorie supprimée avec succès'
  });
});

// Update course count for categories (à appeler quand un cours est créé/supprimé)
const updateCategoryCourseCount = () => {
  categories.forEach(category => {
    category.courseCount = courses.filter(course => course.category === category.name).length;
  });
};

// Appeler cette fonction au démarrage
updateCategoryCourseCount();


// === SYSTÈME DE GESTION AVANCÉE DES ADMINISTRATEURS === //

// Get all administrators (excluding students)
app.get('/api/admin/administrators', checkPermission('manage_users'), (req, res) => {
  const administrators = users.filter(user => 
    user.role !== 'student' && user.role !== 'instructor'
  );
  
  res.json({
    success: true,
    data: {
      administrators: administrators.map(admin => ({
        id: admin.id,
        firstName: admin.firstName,
        lastName: admin.lastName,
        email: admin.email,
        role: admin.role,
        isActive: admin.isActive,
        createdAt: admin.createdAt,
        lastLogin: admin.lastLogin,
        permissions: adminRoles[admin.role]?.permissions || []
      })),
      totalAdmins: administrators.length,
      activeAdmins: administrators.filter(a => a.isActive).length
    }
  });
});

// Create new administrator
app.post('/api/admin/administrators', checkPermission('manage_users'), (req, res) => {
  const { firstName, lastName, email, password, role } = req.body;
  
  if (!firstName || !lastName || !email || !password || !role) {
    return res.status(400).json({
      success: false,
      message: 'Tous les champs sont requis'
    });
  }

  // Vérifier si l'email existe déjà
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'Un utilisateur avec cet email existe déjà'
    });
  }

  // Vérifier que le rôle est valide
  if (!adminRoles[role] && !['instructor', 'student'].includes(role)) {
    return res.status(400).json({
      success: false,
      message: 'Rôle invalide'
    });
  }

  const newAdmin = {
    id: (users.length + 1).toString(),
    firstName,
    lastName,
    email,
    password, // En production, hasher le mot de passe
    role,
    isActive: true,
    createdAt: new Date().toISOString().split('T')[0],
    lastLogin: null
  };

  users.push(newAdmin);

  res.json({
    success: true,
    message: 'Administrateur créé avec succès',
    data: { 
      administrator: {
        ...newAdmin,
        permissions: adminRoles[role]?.permissions || []
      }
    }
  });
});

// Update administrator permissions and status
app.put('/api/admin/administrators/:adminId', checkPermission('manage_users'), (req, res) => {
  const { adminId } = req.params;
  const { role, isActive } = req.body;
  
  const admin = users.find(u => u.id === adminId && u.role !== 'student' && u.role !== 'instructor');
  if (!admin) {
    return res.status(404).json({
      success: false,
      message: 'Administrateur non trouvé'
    });
  }

  if (role && !adminRoles[role] && !['instructor', 'student'].includes(role)) {
    return res.status(400).json({
      success: false,
      message: 'Rôle invalide'
    });
  }

  if (role) admin.role = role;
  if (isActive !== undefined) admin.isActive = isActive;

  res.json({
    success: true,
    message: 'Administrateur mis à jour avec succès',
    data: { 
      administrator: {
        ...admin,
        permissions: adminRoles[admin.role]?.permissions || []
      }
    }
  });
});

// Get administrator activity log (simulé)
app.get('/api/admin/administrators/:adminId/activity', checkPermission('manage_users'), (req, res) => {
  const { adminId } = req.params;
  
  const admin = users.find(u => u.id === adminId);
  if (!admin) {
    return res.status(404).json({
      success: false,
      message: 'Administrateur non trouvé'
    });
  }

  // Données d'activité simulées
  const activityLog = [
    {
      id: '1',
      action: 'user_updated',
      description: `Modification du rôle utilisateur ID: 3`,
      timestamp: '2024-10-23 14:30:00',
      ipAddress: '192.168.1.100'
    },
    {
      id: '2', 
      action: 'course_approved',
      description: `Cours approuvé: "Advanced JavaScript Patterns"`,
      timestamp: '2024-10-23 11:15:00',
      ipAddress: '192.168.1.100'
    },
    {
      id: '3',
      action: 'settings_updated',
      description: 'Paramètres de plateforme modifiés',
      timestamp: '2024-10-22 16:45:00',
      ipAddress: '192.168.1.100'
    }
  ];

  res.json({
    success: true,
    data: {
      admin: {
        id: admin.id,
        firstName: admin.firstName,
        lastName: admin.lastName,
        email: admin.email,
        role: admin.role
      },
      activityLog,
      totalActivities: activityLog.length
    }
  });
});

// === SYSTÈME DE RÔLES ADMIN PERSONNALISÉS === //

// Stockage des rôles personnalisés
let customRoles = {
  'super_admin': {
    name: 'Super Administrateur',
    description: 'Accès complet à toutes les fonctionnalités',
    permissions: ['*'],
    isCustom: false,
    userCount: 1
  },
  'support_admin': {
    name: 'Administrateur Support',
    description: 'Gestion des utilisateurs et support',
    permissions: ['view_users', 'view_courses', 'manage_enrollments', 'view_financial', 'view_settings'],
    isCustom: false,
    userCount: 1
  },
  'content_admin': {
    name: 'Administrateur Contenu',
    description: 'Gestion du contenu et approbation des cours',
    permissions: ['view_users', 'manage_courses', 'approve_courses', 'view_enrollments'],
    isCustom: false,
    userCount: 1
  },
  'financial_admin': {
    name: 'Administrateur Financier',
    description: 'Gestion financière et paiements',
    permissions: ['view_users', 'view_financial', 'process_payouts', 'view_transactions'],
    isCustom: false,
    userCount: 1
  }
};

// Get all roles (built-in + custom)
app.get('/api/admin/roles/custom', checkPermission('manage_users'), (req, res) => {
  // Mettre à jour le compteur d'utilisateurs
  Object.keys(customRoles).forEach(roleKey => {
    customRoles[roleKey].userCount = users.filter(user => user.role === roleKey).length;
  });

  res.json({
    success: true,
    data: {
      roles: customRoles,
      availablePermissions: [
        'view_users', 'manage_users', 'view_courses', 'manage_courses',
        'approve_courses', 'view_financial', 'manage_financial',
        'view_enrollments', 'manage_enrollments', 'view_settings',
        'manage_settings', 'process_payouts', 'view_transactions'
      ]
    }
  });
});

// Create custom role
app.post('/api/admin/roles/custom', checkPermission('manage_users'), (req, res) => {
  const { name, description, permissions } = req.body;
  
  if (!name || !permissions || !Array.isArray(permissions)) {
    return res.status(400).json({
      success: false,
      message: 'Nom et permissions sont requis'
    });
  }

  // Générer un ID unique
  const roleId = 'custom_' + Date.now();
  
  const newRole = {
    name,
    description: description || '',
    permissions,
    isCustom: true,
    userCount: 0,
    createdAt: new Date().toISOString()
  };

  customRoles[roleId] = newRole;

  // Mettre à jour adminRoles pour la compatibilité
  adminRoles[roleId] = {
    name: newRole.name,
    permissions: newRole.permissions
  };

  res.json({
    success: true,
    message: 'Rôle personnalisé créé avec succès',
    data: { role: { id: roleId, ...newRole } }
  });
});

// Update custom role
app.put('/api/admin/roles/custom/:roleId', checkPermission('manage_users'), (req, res) => {
  const { roleId } = req.params;
  const { name, description, permissions } = req.body;
  
  const role = customRoles[roleId];
  if (!role || !role.isCustom) {
    return res.status(404).json({
      success: false,
      message: 'Rôle personnalisé non trouvé'
    });
  }

  if (name) role.name = name;
  if (description !== undefined) role.description = description;
  if (permissions && Array.isArray(permissions)) role.permissions = permissions;

  // Mettre à jour adminRoles pour la compatibilité
  adminRoles[roleId] = {
    name: role.name,
    permissions: role.permissions
  };

  res.json({
    success: true,
    message: 'Rôle personnalisé mis à jour avec succès',
    data: { role: { id: roleId, ...role } }
  });
});

// Delete custom role
app.delete('/api/admin/roles/custom/:roleId', checkPermission('manage_users'), (req, res) => {
  const { roleId } = req.params;
  
  const role = customRoles[roleId];
  if (!role || !role.isCustom) {
    return res.status(404).json({
      success: false,
      message: 'Rôle personnalisé non trouvé'
    });
  }

  // Vérifier si le rôle est utilisé
  const usersWithRole = users.filter(user => user.role === roleId);
  if (usersWithRole.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Impossible de supprimer ce rôle car il est utilisé par ${usersWithRole.length} utilisateur(s)`
    });
  }

  delete customRoles[roleId];
  delete adminRoles[roleId];

  res.json({
    success: true,
    message: 'Rôle personnalisé supprimé avec succès'
  });
});

// Update user count for roles
const updateRoleUserCounts = () => {
  Object.keys(customRoles).forEach(roleId => {
    customRoles[roleId].userCount = users.filter(user => user.role === roleId).length;
  });
};

// Appeler au démarrage
updateRoleUserCounts();

// Notifications
app.get('/api/admin/notifications', checkPermission('view_settings'), (req, res) => {
  res.json({
    success: true,
    data: {
      notifications,
      unreadCount: notifications.filter(n => !n.read).length
    }
  });
});

// Mark notification as read
app.patch('/api/admin/notifications/:notificationId/read', checkPermission('view_settings'), (req, res) => {
  const { notificationId } = req.params;

  const notification = notifications.find(n => n.id === notificationId);
  if (!notification) {
    return res.status(404).json({
      success: false,
      message: 'Notification not found'
    });
  }

  notification.read = true;

  res.json({
    success: true,
    message: 'Notification marked as read',
    data: { notification }
  });
});

// System settings
app.get('/api/admin/settings', checkPermission('view_settings'), (req, res) => {
  res.json({
    success: true,
    data: {
      settings: {
        platformName: 'Yekola',
        contactEmail: 'info@yekola.online',
        defaultLanguage: 'english',
        platformCommission: 20,
        currency: 'USD',
        requireEmailVerification: true,
        enableTwoFactor: false,
        sessionTimeout: 60,
        maxFileSize: 10,
        allowedFileTypes: ['jpg', 'png', 'pdf', 'mp4'],
        smtpHost: 'smtp.yekola.online',
        smtpPort: 587
      }
    }
  });
});

// Search across all entities
app.get('/api/admin/search', checkPermission('view_dashboard'), (req, res) => {
  const { q } = req.query;
  
  if (!q) {
    return res.json({
      success: true,
      data: { results: [] }
    });
  }

  const searchLower = q.toLowerCase();
  
  const userResults = users
    .filter(user => 
      user.firstName.toLowerCase().includes(searchLower) ||
      user.lastName.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower)
    )
    .slice(0, 5)
    .map(user => ({ type: 'user', ...user }));

  const courseResults = courses
    .filter(course =>
      course.title.toLowerCase().includes(searchLower) ||
      course.description.toLowerCase().includes(searchLower) ||
      course.instructor.toLowerCase().includes(searchLower)
    )
    .slice(0, 5)
    .map(course => ({ type: 'course', ...course }));

  const enrollmentResults = enrollments
    .filter(enrollment =>
      enrollment.studentName.toLowerCase().includes(searchLower) ||
      enrollment.courseTitle.toLowerCase().includes(searchLower)
    )
    .slice(0, 5)
    .map(enrollment => ({ type: 'enrollment', ...enrollment }));

  const results = [...userResults, ...courseResults, ...enrollmentResults];

  res.json({
    success: true,
    data: { results }
  });
});

// Gestion des rôles admin (Super Admin seulement)
app.get('/api/admin/roles', checkPermission('manage_roles'), (req, res) => {
  res.json({
    success: true,
    data: {
      roles: adminRoles,
      availablePermissions: [
        'view_users', 'manage_users', 'view_courses', 'manage_courses',
        'approve_courses', 'view_financial', 'manage_financial',
        'view_enrollments', 'manage_enrollments', 'view_settings',
        'manage_settings', 'process_payouts', 'view_transactions'
      ]
    }
  });
});

app.put('/api/admin/users/:userId/role', checkPermission('manage_users'), (req, res) => {
  const { userId } = req.params;
  const { role } = req.body;
  
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Utilisateur non trouvé'
    });
  }
  
  if (!adminRoles[role] && !['instructor', 'student'].includes(role)) {
    return res.status(400).json({
      success: false,
      message: 'Rôle invalide'
    });
  }
  
  user.role = role;
  
  res.json({
    success: true,
    message: `Rôle mis à jour pour ${user.firstName} ${user.lastName}`,
    data: { user }
  });
});

// === SYSTÈME D'APPROBATION DES INSTRUCTEURS === //

// Route pour les instructeurs en attente d'approbation
app.get('/api/admin/instructors/pending', checkPermission('manage_users'), (req, res) => {
  const pendingInstructors = users.filter(user => 
    user.role === 'instructor' && user.approvalStatus === 'pending'
  );
  
  res.json({
    success: true,
    data: {
      instructors: pendingInstructors,
      totalPending: pendingInstructors.length
    }
  });
});

// Route d'approbation d'un instructeur
app.post('/api/admin/instructors/:instructorId/approve', checkPermission('manage_users'), (req, res) => {
  const { instructorId } = req.params;
  const { notes } = req.body;
  
  const instructor = users.find(u => u.id === instructorId && u.role === 'instructor');
  if (!instructor) {
    return res.status(404).json({
      success: false,
      message: 'Instructeur non trouvé'
    });
  }
  
  // Mettre à jour le statut
  instructor.approvalStatus = 'approved';
  instructor.approvedAt = new Date().toISOString().split('T')[0];
  instructor.approvedBy = 'super_admin'; // En réel, utiliser req.user.id
  instructor.approvalNotes = notes;
  instructor.isActive = true;
  
  res.json({
    success: true,
    message: 'Instructeur approuvé avec succès',
    data: { instructor }
  });
});

// Route de rejet d'un instructeur
app.post('/api/admin/instructors/:instructorId/reject', checkPermission('manage_users'), (req, res) => {
  const { instructorId } = req.params;
  const { reason } = req.body;
  
  const instructor = users.find(u => u.id === instructorId && u.role === 'instructor');
  if (!instructor) {
    return res.status(404).json({
      success: false,
      message: 'Instructeur non trouvé'
    });
  }
  
  // Mettre à jour le statut
  instructor.approvalStatus = 'rejected';
  instructor.rejectedAt = new Date().toISOString().split('T')[0];
  instructor.rejectedBy = 'super_admin';
  instructor.rejectionReason = reason;
  instructor.isActive = false;
  
  res.json({
    success: true,
    message: 'Instructeur rejeté',
    data: { instructor }
  });
});

// Statistiques d'approbation instructeurs
app.get('/api/admin/instructors/approval-stats', checkPermission('manage_users'), (req, res) => {
  const instructors = users.filter(u => u.role === 'instructor');
  const totalInstructors = instructors.length;
  const pendingInstructors = instructors.filter(i => i.approvalStatus === 'pending').length;
  const approvedInstructors = instructors.filter(i => i.approvalStatus === 'approved').length;
  const rejectedInstructors = instructors.filter(i => i.approvalStatus === 'rejected').length;
  
  res.json({
    success: true,
    data: {
      totalInstructors,
      pendingInstructors,
      approvedInstructors,
      rejectedInstructors,
      approvalRate: totalInstructors > 0 ? Math.round((approvedInstructors / totalInstructors) * 100) : 0
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Yekola Advanced Server running on port ${PORT}`);
  console.log(`📚 API: http://localhost:${PORT}`);
  console.log(`🔍 Search, Analytics & Notifications Ready!`);
  console.log(`👤 Login: superadmin@yekola.online / admin123`);
});