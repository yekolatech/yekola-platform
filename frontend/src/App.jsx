import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import ApprovalDashboard from './components/ApprovalDashboard';
import CourseApproval from './components/CourseApproval';
import LanguageSwitcher from './components/LanguageSwitcher';
import InstructorApproval from './components/instructor/InstructorApproval.jsx';
import AdminManagement from './components/AdminManagement';
import CustomRoleManagement from './components/CustomRoleManagement';
import InstructorCourses from './components/instructor/InstructorCourses.jsx';
import InstructorStudents from './components/instructor/InstructorStudents.jsx';
import InstructorFinance from './components/instructor/InstructorFinance.jsx';
import InstructorCommunication from './components/instructor/InstructorCommunication.jsx';
import InstructorDashboard from './components/instructor/InstructorDashboard.jsx';

// Main App Component
function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Simulate fetching user data
      setUser({
        id: '1',
        email: 'superadmin@yekola.online',
        firstName: 'Super',
        lastName: 'Admin',
        role: 'super_admin'
      });
    }
    setLoading(false);
  }, []);
// Language Switcher Component
const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  
  const handleLanguageChange = (language) => {
    i18n.changeLanguage(language);
  };

  return (
    <div className="language-switcher">
      <button 
        className={`lang-btn ${i18n.language === 'fr' ? 'active' : ''}`}
        onClick={() => handleLanguageChange('fr')}
      >
        🇫🇷 FR
      </button>
      <button 
        className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
        onClick={() => handleLanguageChange('en')}
      >
        🇬🇧 EN
      </button>
    </div>
  );
};
  // Login Component
  // Login Component - VERSION CORRIGÉE
const Login = () => {
  const { t } = useTranslation(); // AJOUTEZ CETTE LIGNE
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.data.token);
        setUser(data.data.user);
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <h1>Yekola</h1>
        <p>E-Learning Platform</p>
      </div>
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Admin Login</h2>
        {error && <div className="error-message">{error}</div>}
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-primary" style={{width: '100%'}}>
          Se connecter {/* REMPLACÉ PAR TEXTE FIXE POUR TEST */}
        </button>
        <div className="demo-credentials">
          <p><strong>Identifiants de démonstration:</strong></p>
          <p>superadmin@yekola.online</p>
          <p>admin123</p>
        </div>
      </form>
    </div>
  );
};

  // Header Component
const Header = () => {
  const { t } = useTranslation(); //  ADDED THIS TRANSLATION LINE
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="text-logo">
          <div className="logo-placeholder">Y</div>
          <h1>Yekola Admin</h1>
        </div>
        <div className="user-info">
          <span>{t('common.welcome', { name: `${user.firstName} ${user.lastName}` })}</span> {/* ← UPDATED THIS LINE */}
          <span className="user-role">{t(`roles.${user.role}`)}</span> {/* ← UPDATED THIS LINE */}
          <LanguageSwitcher /> {/* ← ADDD THIS LINE */}
          <button className="logout-btn" onClick={handleLogout}>
            {t('common.logout')} {/* ← UPDATED THIS LINE */}
          </button>
        </div>
      </div>
    </header>
  );
};

// Navigation Component - VERSION CORRIGÉE
const Navigation = () => {
  const { t } = useTranslation();
  
  // Simulation des permissions utilisateur
  const userPermissions = {
    'super_admin': ['*'],
    'support_admin': ['view_users', 'view_courses', 'view_financial', 'view_enrollments'],
    'content_admin': ['view_users', 'manage_courses', 'view_enrollments'],
    'financial_admin': ['view_users', 'view_financial', 'view_transactions'],
    'instructor': ['instructor_dashboard', 'view_dashboard', 'view_courses', 'view_enrollments'],
    'student': ['student_dashboard']
  }[user?.role] || [];

  const hasPermission = (permission) => {
    return userPermissions.includes('*') || userPermissions.includes(permission);
  };

  return (
    <nav className="app-nav">
     {hasPermission('view_dashboard') && (
      <button 
       className={`nav-btn ${currentView === 'approval-dashboard' ? 'active' : ''}`}
       onClick={() => setCurrentView('approval-dashboard')}
      >
     📊 Dashboard Approval
    </button>
     )}
      
      {hasPermission('view_users') && (
        <button 
          className={`nav-btn ${currentView === 'users' ? 'active' : ''}`}
          onClick={() => setCurrentView('users')}
        >
          👥 {t('nav.users')}
        </button>
      )}
      
      {hasPermission('view_courses') && (
        <button 
          className={`nav-btn ${currentView === 'courses' ? 'active' : ''}`}
          onClick={() => setCurrentView('courses')}
        >
          📚 {t('nav.courses')}
        </button>
      )}
      
      {hasPermission('view_financial') && (
        <button 
          className={`nav-btn ${currentView === 'financial' ? 'active' : ''}`}
          onClick={() => setCurrentView('financial')}
        >
          💰 {t('nav.financial')}
        </button>
      )}
      
    
{/* NOUVEAU : Bouton Approval Instructeurs */}
      {hasPermission('manage_users') && (
        <button 
          className={`nav-btn ${currentView === 'instructor-approval' ? 'active' : ''}`}
          onClick={() => setCurrentView('instructor-approval')}
        >
          👨‍🏫 Approval Instructeurs
        </button>
      )}
      {hasPermission('approve_courses') && (
      <button 
        className={`nav-btn ${currentView === 'course-approval' ? 'active' : ''}`}
        onClick={() => setCurrentView('course-approval')}
      >
      📚 Approval Cours
     </button>
     )}
      {hasPermission('manage_settings') && (
        <button 
          className={`nav-btn ${currentView === 'settings' ? 'active' : ''}`}
          onClick={() => setCurrentView('settings')}
        >
          ⚙️ {t('nav.settings')}
        </button>
      )}
      
      {hasPermission('manage_roles') && (
        <button 
          className={`nav-btn ${currentView === 'roles' ? 'active' : ''}`}
          onClick={() => setCurrentView('roles')}
        >
          👑 {t('access.role_management')}
        </button>
      )}
      
            {user?.role === 'instructor' && (
        <>
          <button 
            className={`nav-btn ${currentView === 'instructor' ? 'active' : ''}`}
            onClick={() => setCurrentView('instructor')}
          >
            👨‍🏫 {t('instructor.dashboard')}
          </button>

          <button 
            className={`nav-btn ${currentView === 'instructor-courses' ? 'active' : ''}`}
            onClick={() => setCurrentView('instructor-courses')}
          >
            📚 Mes Cours
          </button>
          
          <button 
            className={`nav-btn ${currentView === 'instructor-students' ? 'active' : ''}`}
            onClick={() => setCurrentView('instructor-students')}
          >
            👥 Mes Étudiants
          </button>
          
          <button 
            className={`nav-btn ${currentView === 'instructor-finance' ? 'active' : ''}`}
            onClick={() => setCurrentView('instructor-finance')}
          >
            💰 Mes Revenus
          </button>
          
          <button 
            className={`nav-btn ${currentView === 'instructor-communication' ? 'active' : ''}`}
            onClick={() => setCurrentView('instructor-communication')}
          >
            💬 Communication
          </button>
        </>
      )}

      {hasPermission('manage_users') && (
        <button 
          className={`nav-btn ${currentView === 'admins' ? 'active' : ''}`}
          onClick={() => setCurrentView('admins')}
        >
          👨‍💼 Administrateurs
        </button>
      )}
       {hasPermission('manage_users') && (
         <button 
          className={`nav-btn ${currentView === 'custom-roles' ? 'active' : ''}`}
         onClick={() => setCurrentView('custom-roles')}
       >
        👑 Rôles Personnalisés
        </button>
    )}
    </nav>
  );
};

  // Dashboard Component
// Dashboard Component - UPDATED WITH FRENCH TRANSLATIONS
const Dashboard = () => {
  const { t } = useTranslation();
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        console.log('Fetching dashboard data...');
        const response = await fetch('/api/admin/overview');
        
        // Check if we got a proper response
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Dashboard data received:', data);
        
        if (data.success) {
          setDashboardData(data.data);
        } else {
          throw new Error(data.message || 'Failed to fetch data');
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setError('Backend server not available. Using demo data.');
        
        // Fallback demo data
        setDashboardData({
          metrics: {
            totalUsers: 156,
            totalCourses: 24,
            totalRevenue: 12450,
            activeEnrollments: 89,
            totalEnrollments: 245,
            platformEarnings: 2490,
            completionRate: 68
          },
          recentUsers: [
            {
              id: '1',
              firstName: 'Super',
              lastName: 'Admin',
              email: 'superadmin@yekola.online',
              role: 'super_admin',
              createdAt: '2024-01-01'
            },
            {
              id: '2',
              firstName: 'Jane',
              lastName: 'Smith',
              email: 'instructor@yekola.online',
              role: 'instructor',
              createdAt: '2024-02-15'
            }
          ]
        });
      }
    };

    fetchDashboardData();
  }, []);

  if (!dashboardData) {
    return (
      <div className="dashboard-content">
        <h2>{t('dashboard.title')}</h2>
        <div>{t('common.loading')}...</div>
        {error && <div className="error-message">{error}</div>}
      </div>
    );
  }

  return (
    <div className="dashboard-content">
      <h2>{t('dashboard.title')}</h2>
      {error && <div className="error-message">{error}</div>}
      
      <div className="metrics-grid">
        <div className="metric-card">
          <h3>{t('dashboard.totalUsers')}</h3>
          <div className="metric-value">{dashboardData.metrics.totalUsers}</div>
        </div>
        <div className="metric-card">
          <h3>{t('dashboard.totalCourses')}</h3>
          <div className="metric-value">{dashboardData.metrics.totalCourses}</div>
        </div>
        <div className="metric-card financial">
          <h3>{t('dashboard.totalRevenue')}</h3>
          <div className="metric-value">{dashboardData.metrics.totalRevenue.toLocaleString('fr-FR')} €</div>
        </div>
        <div className="metric-card">
          <h3>{t('dashboard.activeEnrollments')}</h3>
          <div className="metric-value">{dashboardData.metrics.activeEnrollments}</div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>{t('dashboard.recentUsers')}</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>{t('users.name')}</th>
                <th>{t('users.email')}</th>
                <th>{t('users.role')}</th>
                <th>{t('users.registrationDate')}</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.recentUsers.map(user => (
                <tr key={user.id}>
                  <td>{user.firstName} {user.lastName}</td>
                  <td>{user.email}</td>
                  <td><span className={`role-badge role-${user.role}`}>{t(`roles.${user.role}`)}</span></td>
                  <td>{user.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

  // Users Management Component
  const UsersManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchUsers = async () => {
        try {
          const response = await fetch('/api/admin/users');
          const data = await response.json();
          if (data.success) {
            setUsers(data.data.users);
          }
        } catch (error) {
          console.error('Error fetching users:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchUsers();
    }, []);

    if (loading) return <div>Loading users...</div>;

    return (
      <div className="user-management">
        <div className="section-header">
          <h2>User Management</h2>
          <button className="btn-primary">Add User</button>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.firstName} {user.lastName}</td>
                  <td>{user.email}</td>
                  <td><span className={`role-badge role-${user.role}`}>{user.role}</span></td>
                  <td><span className={`status-badge status-${user.isActive ? 'active' : 'inactive'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span></td>
                  <td>{user.lastLogin}</td>
                  <td>
                    <button className="btn-edit">Edit</button>
                    <button className="btn-delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Courses Management Component
  const CoursesManagement = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchCourses = async () => {
        try {
          const response = await fetch('/api/admin/courses');
          const data = await response.json();
          if (data.success) {
            setCourses(data.data.courses);
          }
        } catch (error) {
          console.error('Error fetching courses:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchCourses();
    }, []);

    if (loading) return <div>Loading courses...</div>;

    return (
      <div className="course-management">
        <div className="section-header">
          <h2>Course Management</h2>
          <button className="btn-primary">Create Course</button>
        </div>
        <div className="courses-grid">
          {courses.map(course => (
            <div key={course.id} className="course-card">
              <h3>{course.title}</h3>
              <p><strong>Instructor:</strong> {course.instructor}</p>
              <p><strong>Price:</strong> ${course.price}</p>
              <p><strong>Students:</strong> {course.totalStudents}</p>
              <p><strong>Status:</strong> 
                <span className={`status-badge status-${course.status}`}>
                  {course.status}
                </span>
              </p>
              <p><strong>Revenue:</strong> ${course.revenue.toLocaleString()}</p>
              <div className="course-actions">
                <button className="btn-edit">Edit</button>
                <button className="btn-delete">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Financial Management Component
  const FinancialManagement = () => {
    const [financialData, setFinancialData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchFinancialData = async () => {
        try {
          const response = await fetch('/api/admin/financial/overview');
          const data = await response.json();
          if (data.success) {
            setFinancialData(data.data);
          }
        } catch (error) {
          console.error('Error fetching financial data:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchFinancialData();
    }, []);

    if (loading) return <div>Loading financial data...</div>;
    if (!financialData) return <div>No data available</div>;

    return (
      <div className="financial-management">
        <div className="section-header">
          <h2>Financial Overview</h2>
        </div>
        <div className="financial-metrics">
          <div className="metric-card financial">
            <h3>Total Revenue</h3>
            <div className="metric-value">${financialData.metrics.totalRevenue.toLocaleString()}</div>
          </div>
          <div className="metric-card financial">
            <h3>Platform Earnings</h3>
            <div className="metric-value">${financialData.metrics.platformEarnings.toLocaleString()}</div>
          </div>
          <div className="metric-card financial">
            <h3>Instructor Payouts</h3>
            <div className="metric-value">${financialData.metrics.instructorPayouts.toLocaleString()}</div>
          </div>
        </div>

        <div className="recent-activity">
          <h3>Recent Transactions</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {financialData.recentTransactions.map(transaction => (
                  <tr key={transaction.id}>
                    <td>{transaction.studentName}</td>
                    <td>{transaction.courseTitle}</td>
                    <td>${transaction.amount}</td>
                    <td>{transaction.createdAt}</td>
                    <td><span className={`status-badge status-${transaction.status}`}>
                      {transaction.status}
                    </span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Complete SystemSettings Component
  const SystemSettings = () => {
    const [settings, setSettings] = useState({
      platformName: 'Yekola',
      platformDescription: 'Professional E-Learning Platform',
      contactEmail: 'info@yekola.online',
      supportEmail: 'support@yekola.online',
      defaultLanguage: 'english',
      timezone: 'UTC+1',
      dateFormat: 'DD/MM/YYYY',
      platformCommission: 20,
      currency: 'USD',
      paymentMethods: ['credit_card', 'paypal'],
      taxRate: 0,
      enableTax: false,
      requireEmailVerification: true,
      enableTwoFactor: false,
      sessionTimeout: 60,
      maxLoginAttempts: 5,
      passwordMinLength: 8,
      allowCoursePreviews: true,
      maxCourseDuration: 10,
      maxFileSize: 100,
      allowedFileTypes: ['jpg', 'png', 'pdf', 'mp4', 'zip'],
      autoApproveCourses: false,
      smtpHost: 'smtp.yekola.online',
      smtpPort: 587,
      smtpUsername: 'noreply@yekola.online',
      smtpPassword: '',
      sendWelcomeEmail: true,
      sendCourseCompletionEmail: true,
      sendPaymentReceipts: true,
      primaryColor: '#0056B3',
      secondaryColor: '#28a745',
      logoUrl: '',
      faviconUrl: '',
      enableDarkMode: false,
      maintenanceMode: false,
      enableAnalytics: true,
      googleAnalyticsId: '',
      enableCDN: false,
      cacheEnabled: true
    });

    const [loading, setLoading] = useState(false);
    const [saveStatus, setSaveStatus] = useState('');
    const [activeSettingsTab, setActiveSettingsTab] = useState('general');

    // Simulate loading settings from API
    useEffect(() => {
      const loadSettings = async () => {
        setLoading(true);
        try {
          // Simulate API call
          setTimeout(() => {
            setLoading(false);
          }, 1000);
        } catch (error) {
          console.error('Error loading settings:', error);
          setLoading(false);
        }
      };
      loadSettings();
    }, []);

    const handleSaveSettings = async () => {
      setLoading(true);
      setSaveStatus('saving');
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setSaveStatus('success');
        setTimeout(() => setSaveStatus(''), 3000);
      } catch (error) {
        setSaveStatus('error');
        setTimeout(() => setSaveStatus(''), 3000);
      } finally {
        setLoading(false);
      }
    };

    const handleResetSettings = () => {
      if (window.confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
        setSettings({
          platformName: 'Yekola',
          platformDescription: 'Professional E-Learning Platform',
          contactEmail: 'info@yekola.online',
          supportEmail: 'support@yekola.online',
          defaultLanguage: 'english',
          timezone: 'UTC+1',
          dateFormat: 'DD/MM/YYYY',
          platformCommission: 20,
          currency: 'USD',
          paymentMethods: ['credit_card', 'paypal'],
          taxRate: 0,
          enableTax: false,
          requireEmailVerification: true,
          enableTwoFactor: false,
          sessionTimeout: 60,
          maxLoginAttempts: 5,
          passwordMinLength: 8,
          allowCoursePreviews: true,
          maxCourseDuration: 10,
          maxFileSize: 100,
          allowedFileTypes: ['jpg', 'png', 'pdf', 'mp4', 'zip'],
          autoApproveCourses: false,
          smtpHost: 'smtp.yekola.online',
          smtpPort: 587,
          smtpUsername: 'noreply@yekola.online',
          smtpPassword: '',
          sendWelcomeEmail: true,
          sendCourseCompletionEmail: true,
          sendPaymentReceipts: true,
          primaryColor: '#0056B3',
          secondaryColor: '#28a745',
          logoUrl: '',
          faviconUrl: '',
          enableDarkMode: false,
          maintenanceMode: false,
          enableAnalytics: true,
          googleAnalyticsId: '',
          enableCDN: false,
          cacheEnabled: true
        });
      }
    };

    const handleSettingChange = (key, value) => {
      setSettings(prev => ({
        ...prev,
        [key]: value
      }));
    };

    const handleArraySettingChange = (key, itemValue, checked) => {
      setSettings(prev => {
        const currentArray = prev[key] || [];
        if (checked) {
          return { ...prev, [key]: [...currentArray, itemValue] };
        } else {
          return { ...prev, [key]: currentArray.filter(item => item !== itemValue) };
        }
      });
    };

    const renderSaveStatus = () => {
      switch (saveStatus) {
        case 'saving':
          return <div className="save-status saving">Saving changes...</div>;
        case 'success':
          return <div className="save-status success">Settings saved successfully!</div>;
        case 'error':
          return <div className="save-status error">Failed to save settings. Please try again.</div>;
        default:
          return null;
      }
    };

    const renderGeneralSettings = () => (
      <div className="settings-section">
        <h3>Platform Configuration</h3>
        
        <div className="settings-grid">
          <div className="setting-group">
            <label>Platform Name</label>
            <input
              type="text"
              value={settings.platformName}
              onChange={(e) => handleSettingChange('platformName', e.target.value)}
              placeholder="Your Platform Name"
            />
          </div>

          <div className="setting-group">
            <label>Platform Description</label>
            <textarea
              value={settings.platformDescription}
              onChange={(e) => handleSettingChange('platformDescription', e.target.value)}
              placeholder="Brief description of your platform"
              rows="3"
            />
          </div>

          <div className="setting-group">
            <label>Contact Email</label>
            <input
              type="email"
              value={settings.contactEmail}
              onChange={(e) => handleSettingChange('contactEmail', e.target.value)}
              placeholder="contact@yourplatform.com"
            />
          </div>

          <div className="setting-group">
            <label>Support Email</label>
            <input
              type="email"
              value={settings.supportEmail}
              onChange={(e) => handleSettingChange('supportEmail', e.target.value)}
              placeholder="support@yourplatform.com"
            />
          </div>

          <div className="setting-group">
            <label>Default Language</label>
            <select
              value={settings.defaultLanguage}
              onChange={(e) => handleSettingChange('defaultLanguage', e.target.value)}
            >
              <option value="english">English</option>
              <option value="french">French</option>
              <option value="spanish">Spanish</option>
              <option value="german">German</option>
              <option value="portuguese">Portuguese</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Timezone</label>
            <select
              value={settings.timezone}
              onChange={(e) => handleSettingChange('timezone', e.target.value)}
            >
              <option value="UTC-12">UTC-12</option>
              <option value="UTC-8">UTC-8</option>
              <option value="UTC-5">UTC-5</option>
              <option value="UTC-0">UTC±0</option>
              <option value="UTC+1">UTC+1</option>
              <option value="UTC+3">UTC+3</option>
              <option value="UTC+5">UTC+5</option>
              <option value="UTC+8">UTC+8</option>
              <option value="UTC+10">UTC+10</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Date Format</label>
            <select
              value={settings.dateFormat}
              onChange={(e) => handleSettingChange('dateFormat', e.target.value)}
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              <option value="DD MMM YYYY">DD MMM YYYY</option>
            </select>
          </div>
        </div>
      </div>
    );

    const renderPaymentSettings = () => (
      <div className="settings-section">
        <h3>Payment & Financial Settings</h3>
        
        <div className="settings-grid">
          <div className="setting-group">
            <label>Platform Commission (%)</label>
            <input
              type="number"
              value={settings.platformCommission}
              onChange={(e) => handleSettingChange('platformCommission', parseInt(e.target.value))}
              min="0"
              max="50"
              step="1"
            />
            <small>Percentage you take from each course sale</small>
          </div>

          <div className="setting-group">
            <label>Default Currency</label>
            <select
              value={settings.currency}
              onChange={(e) => handleSettingChange('currency', e.target.value)}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="CAD">CAD ($)</option>
              <option value="AUD">AUD ($)</option>
              <option value="CDF">CDF (FC)</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Tax Rate (%)</label>
            <input
              type="number"
              value={settings.taxRate}
              onChange={(e) => handleSettingChange('taxRate', parseFloat(e.target.value))}
              min="0"
              max="30"
              step="0.1"
              disabled={!settings.enableTax}
            />
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.enableTax}
                onChange={(e) => handleSettingChange('enableTax', e.target.checked)}
              />
              Enable Tax Calculation
            </label>
          </div>

          <div className="setting-group">
            <label>Allowed Payment Methods</label>
            <div className="checkbox-list">
              <label>
                <input
                  type="checkbox"
                  checked={settings.paymentMethods.includes('credit_card')}
                  onChange={(e) => handleArraySettingChange('paymentMethods', 'credit_card', e.target.checked)}
                />
                Credit/Debit Cards
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.paymentMethods.includes('paypal')}
                  onChange={(e) => handleArraySettingChange('paymentMethods', 'paypal', e.target.checked)}
                />
                PayPal
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.paymentMethods.includes('bank_transfer')}
                  onChange={(e) => handleArraySettingChange('paymentMethods', 'bank_transfer', e.target.checked)}
                />
                Bank Transfer
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.paymentMethods.includes('crypto')}
                  onChange={(e) => handleArraySettingChange('paymentMethods', 'crypto', e.target.checked)}
                />
                Cryptocurrency
              </label>
            </div>
          </div>
        </div>
      </div>
    );

    const renderSecuritySettings = () => (
      <div className="settings-section">
        <h3>Security & Access Control</h3>
        
        <div className="settings-grid">
          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.requireEmailVerification}
                onChange={(e) => handleSettingChange('requireEmailVerification', e.target.checked)}
              />
              Require Email Verification
            </label>
            <small>Users must verify their email before accessing the platform</small>
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.enableTwoFactor}
                onChange={(e) => handleSettingChange('enableTwoFactor', e.target.checked)}
              />
              Enable Two-Factor Authentication
            </label>
            <small>Adds an extra layer of security for user accounts</small>
          </div>

          <div className="setting-group">
            <label>Session Timeout (minutes)</label>
            <input
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
              min="5"
              max="1440"
            />
            <small>How long before users are automatically logged out</small>
          </div>

          <div className="setting-group">
            <label>Max Login Attempts</label>
            <input
              type="number"
              value={settings.maxLoginAttempts}
              onChange={(e) => handleSettingChange('maxLoginAttempts', parseInt(e.target.value))}
              min="1"
              max="10"
            />
            <small>Number of failed login attempts before temporary lockout</small>
          </div>

          <div className="setting-group">
            <label>Minimum Password Length</label>
            <input
              type="number"
              value={settings.passwordMinLength}
              onChange={(e) => handleSettingChange('passwordMinLength', parseInt(e.target.value))}
              min="6"
              max="20"
            />
          </div>
        </div>
      </div>
    );

    const renderCourseSettings = () => (
      <div className="settings-section">
        <h3>Course & Content Settings</h3>
        
        <div className="settings-grid">
          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.allowCoursePreviews}
                onChange={(e) => handleSettingChange('allowCoursePreviews', e.target.checked)}
              />
              Allow Course Previews
            </label>
            <small>Users can preview course content before purchasing</small>
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.autoApproveCourses}
                onChange={(e) => handleSettingChange('autoApproveCourses', e.target.checked)}
              />
              Auto-approve New Courses
            </label>
            <small>Courses are published immediately without admin review</small>
          </div>

          <div className="setting-group">
            <label>Max Course Duration (hours)</label>
            <input
              type="number"
              value={settings.maxCourseDuration}
              onChange={(e) => handleSettingChange('maxCourseDuration', parseInt(e.target.value))}
              min="1"
              max="100"
            />
          </div>

          <div className="setting-group">
            <label>Max File Size (MB)</label>
            <input
              type="number"
              value={settings.maxFileSize}
              onChange={(e) => handleSettingChange('maxFileSize', parseInt(e.target.value))}
              min="1"
              max="500"
            />
            <small>Maximum size for course material uploads</small>
          </div>

          <div className="setting-group">
            <label>Allowed File Types</label>
            <div className="checkbox-list">
              {['jpg', 'png', 'gif', 'pdf', 'doc', 'docx', 'mp4', 'mov', 'zip', 'rar'].map(type => (
                <label key={type}>
                  <input
                    type="checkbox"
                    checked={settings.allowedFileTypes.includes(type)}
                    onChange={(e) => handleArraySettingChange('allowedFileTypes', type, e.target.checked)}
                  />
                  {type.toUpperCase()}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    );

    const renderEmailSettings = () => (
      <div className="settings-section">
        <h3>Email & Notifications</h3>
        
        <div className="settings-grid">
          <div className="setting-group">
            <label>SMTP Host</label>
            <input
              type="text"
              value={settings.smtpHost}
              onChange={(e) => handleSettingChange('smtpHost', e.target.value)}
              placeholder="smtp.yourdomain.com"
            />
          </div>

          <div className="setting-group">
            <label>SMTP Port</label>
            <input
              type="number"
              value={settings.smtpPort}
              onChange={(e) => handleSettingChange('smtpPort', parseInt(e.target.value))}
              min="1"
              max="65535"
            />
          </div>

          <div className="setting-group">
            <label>SMTP Username</label>
            <input
              type="text"
              value={settings.smtpUsername}
              onChange={(e) => handleSettingChange('smtpUsername', e.target.value)}
              placeholder="noreply@yourdomain.com"
            />
          </div>

          <div className="setting-group">
            <label>SMTP Password</label>
            <input
              type="password"
              value={settings.smtpPassword}
              onChange={(e) => handleSettingChange('smtpPassword', e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.sendWelcomeEmail}
                onChange={(e) => handleSettingChange('sendWelcomeEmail', e.target.checked)}
              />
              Send Welcome Email
            </label>
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.sendCourseCompletionEmail}
                onChange={(e) => handleSettingChange('sendCourseCompletionEmail', e.target.checked)}
              />
              Send Course Completion Certificates
            </label>
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.sendPaymentReceipts}
                onChange={(e) => handleSettingChange('sendPaymentReceipts', e.target.checked)}
              />
              Send Payment Receipts
            </label>
          </div>
        </div>
      </div>
    );

    const renderAppearanceSettings = () => (
      <div className="settings-section">
        <h3>Appearance & Branding</h3>
        
        <div className="settings-grid">
          <div className="setting-group">
            <label>Primary Color</label>
            <div className="color-picker">
              <input
                type="color"
                value={settings.primaryColor}
                onChange={(e) => handleSettingChange('primaryColor', e.target.value)}
              />
              <span>{settings.primaryColor}</span>
            </div>
          </div>

          <div className="setting-group">
            <label>Secondary Color</label>
            <div className="color-picker">
              <input
                type="color"
                value={settings.secondaryColor}
                onChange={(e) => handleSettingChange('secondaryColor', e.target.value)}
              />
              <span>{settings.secondaryColor}</span>
            </div>
          </div>

          <div className="setting-group">
            <label>Logo URL</label>
            <input
              type="url"
              value={settings.logoUrl}
              onChange={(e) => handleSettingChange('logoUrl', e.target.value)}
              placeholder="https://yourplatform.com/logo.png"
            />
          </div>

          <div className="setting-group">
            <label>Favicon URL</label>
            <input
              type="url"
              value={settings.faviconUrl}
              onChange={(e) => handleSettingChange('faviconUrl', e.target.value)}
              placeholder="https://yourplatform.com/favicon.ico"
            />
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.enableDarkMode}
                onChange={(e) => handleSettingChange('enableDarkMode', e.target.checked)}
              />
              Enable Dark Mode
            </label>
          </div>
        </div>
      </div>
    );

    const renderAdvancedSettings = () => (
      <div className="settings-section">
        <h3>Advanced Settings</h3>
        
        <div className="settings-grid">
          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
              />
              Maintenance Mode
            </label>
            <small>Take the platform offline for maintenance</small>
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.enableAnalytics}
                onChange={(e) => handleSettingChange('enableAnalytics', e.target.checked)}
              />
              Enable Analytics
            </label>
          </div>

          <div className="setting-group">
            <label>Google Analytics ID</label>
            <input
              type="text"
              value={settings.googleAnalyticsId}
              onChange={(e) => handleSettingChange('googleAnalyticsId', e.target.value)}
              placeholder="G-XXXXXXXXXX"
              disabled={!settings.enableAnalytics}
            />
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.enableCDN}
                onChange={(e) => handleSettingChange('enableCDN', e.target.checked)}
              />
              Enable CDN
            </label>
            <small>Use Content Delivery Network for faster loading</small>
          </div>

          <div className="setting-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={settings.cacheEnabled}
                onChange={(e) => handleSettingChange('cacheEnabled', e.target.checked)}
              />
              Enable Caching
            </label>
            <small>Improve performance with data caching</small>
          </div>
        </div>

        <div className="danger-zone">
          <h4>Danger Zone</h4>
          <div className="danger-actions">
            <button 
              className="btn-danger"
              onClick={handleResetSettings}
            >
              Reset All Settings
            </button>
            <small>This will reset all settings to their default values</small>
          </div>
        </div>
      </div>
    );

    if (loading) {
      return (
        <div className="system-settings">
          <div className="loading-section">
            <div className="loading-spinner"></div>
            <p>Loading settings...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="system-settings">
        <div className="section-header">
          <h2>System Settings</h2>
          <div className="settings-actions">
            <button 
              className="btn-secondary"
              onClick={handleResetSettings}
            >
              Reset to Defaults
            </button>
            <button 
              className="btn-primary" 
              onClick={handleSaveSettings}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        {renderSaveStatus()}

        <div className="settings-tabs">
          <button 
            className={activeSettingsTab === 'general' ? 'settings-tab active' : 'settings-tab'}
            onClick={() => setActiveSettingsTab('general')}
          >
            ⚙️ General
          </button>
          <button 
            className={activeSettingsTab === 'payment' ? 'settings-tab active' : 'settings-tab'}
            onClick={() => setActiveSettingsTab('payment')}
          >
            💰 Payment
          </button>
          <button 
            className={activeSettingsTab === 'security' ? 'settings-tab active' : 'settings-tab'}
            onClick={() => setActiveSettingsTab('security')}
          >
            🔒 Security
          </button>
          <button 
            className={activeSettingsTab === 'courses' ? 'settings-tab active' : 'settings-tab'}
            onClick={() => setActiveSettingsTab('courses')}
          >
            📚 Courses
          </button>
          <button 
            className={activeSettingsTab === 'email' ? 'settings-tab active' : 'settings-tab'}
            onClick={() => setActiveSettingsTab('email')}
          >
            📧 Email
          </button>
          <button 
            className={activeSettingsTab === 'appearance' ? 'settings-tab active' : 'settings-tab'}
            onClick={() => setActiveSettingsTab('appearance')}
          >
            🎨 Appearance
          </button>
          <button 
            className={activeSettingsTab === 'advanced' ? 'settings-tab active' : 'settings-tab'}
            onClick={() => setActiveSettingsTab('advanced')}
          >
            ⚡ Advanced
          </button>
        </div>

        <div className="settings-content">
          {activeSettingsTab === 'general' && renderGeneralSettings()}
          {activeSettingsTab === 'payment' && renderPaymentSettings()}
          {activeSettingsTab === 'security' && renderSecuritySettings()}
          {activeSettingsTab === 'courses' && renderCourseSettings()}
          {activeSettingsTab === 'email' && renderEmailSettings()}
          {activeSettingsTab === 'appearance' && renderAppearanceSettings()}
          {activeSettingsTab === 'advanced' && renderAdvancedSettings()}
        </div>
      </div>
    );
  };

// Render different views based on currentView state
const renderCurrentView = () => {
  switch (currentView) {
    case 'dashboard':
      if (user?.role === 'instructor') {
        return <InstructorDashboard />;
      } else {
        return <Dashboard />;
      }
    case 'users':
      return <UsersManagement />;
    case 'courses':
      return <CoursesManagement />;
    case 'financial':
      return <FinancialManagement />;
    case 'settings':
      return <SystemSettings />;
    case 'roles':
      return <RoleManagement />; 
    case 'admins':
      return <AdminManagement />;
    case 'custom-roles':
      return <CustomRoleManagement />;
    case 'instructor':
      return <InstructorDashboard />;
    case 'approval':
      return <ApprovalDashboard />;
    case 'instructor-approval':
      return <InstructorApproval />;
    case 'course-approval':
      return <CourseApproval />;
    case 'instructor-courses':
      return <InstructorCourses />;
    case 'instructor-students':
      return <InstructorStudents />;
    case 'instructor-finance':
      return <InstructorFinance />;
    case 'instructor-communication':
      return <InstructorCommunication />;
    default:
      // 🚀 CORRECTION CRITIQUE : Par défaut pour instructeur
      if (user?.role === 'instructor') {
        return <InstructorDashboard />;
      } else {
        return <Dashboard />;
      }
  }
};

// RoleManagement Component - VERSION AMÉLIORÉE
const RoleManagement = () => {
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState({});
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Données mockées améliorées
        setUsers([
          {
            id: '1',
            firstName: 'Super',
            lastName: 'Admin',
            email: 'superadmin@yekola.online',
            role: 'super_admin'
          },
          {
            id: '6', 
            firstName: 'Jean',
            lastName: 'Support',
            email: 'support@yekola.online',
            role: 'support_admin'
          },
          {
            id: '7',
            firstName: 'Marie',
            lastName: 'Content', 
            email: 'content@yekola.online',
            role: 'content_admin'
          },
          {
            id: '8',
            firstName: 'Pierre',
            lastName: 'Finance',
            email: 'finance@yekola.online', 
            role: 'financial_admin'
          },
          {
            id: '2',
            firstName: 'Jane',
            lastName: 'Smith',
            email: 'instructor@yekola.online',
            role: 'instructor'
          },
          {
            id: '3',
            firstName: 'John',
            lastName: 'Doe',
            email: 'student@yekola.online',
            role: 'student'
          }
        ]);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      // Simulation d'appel API
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));
      alert(`Rôle mis à jour avec succès pour ${users.find(u => u.id === userId)?.firstName} !`);
    } catch (error) {
      console.error('Error updating role:', error);
      alert('Erreur lors de la mise à jour du rôle');
    }
  };

  return (
    <div className="role-management">
      <div className="section-header">
        <h2>{t('access.role_management')}</h2>
        <p>Gérez les rôles et permissions des utilisateurs de la plateforme</p>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>{t('users.name')}</th>
              <th>{t('users.email')}</th>
              <th>{t('access.current_role')}</th>
              <th>{t('access.assign_role')}</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.firstName} {user.lastName}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-badge role-${user.role}`}>
                    {t(`adminRoles.${user.role}`)}
                  </span>
                </td>
                <td>
                  <select 
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="role-select"
                  >
                    <option value="super_admin">{t('adminRoles.super_admin')}</option>
                    <option value="support_admin">{t('adminRoles.support_admin')}</option>
                    <option value="content_admin">{t('adminRoles.content_admin')}</option>
                    <option value="financial_admin">{t('adminRoles.financial_admin')}</option>
                    <option value="instructor">{t('adminRoles.instructor')}</option>
                    <option value="student">{t('adminRoles.student')}</option>
                  </select>
                </td>
                <td>
                  <button 
                    className="btn-edit"
                    onClick={() => setSelectedUser(user)}
                  >
                    Voir les permissions
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <div className="user-permissions-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Permissions de {selectedUser.firstName} {selectedUser.lastName}</h3>
              <button 
                className="close-btn"
                onClick={() => setSelectedUser(null)}
              >
                ✕
              </button>
            </div>
            <div className="permissions-list">
              <p><strong>Rôle :</strong> {t(`adminRoles.${selectedUser.role}`)}</p>
              <p><strong>Email :</strong> {selectedUser.email}</p>
              <div className="permissions-grid">
                <h4>Permissions accordées :</h4>
                {/* Liste des permissions selon le rôle */}
                <div className="permission-item">✅ Accès au tableau de bord</div>
                <div className="permission-item">✅ Gestion des utilisateurs</div>
                <div className="permission-item">✅ Gestion des cours</div>
                <div className="permission-item">✅ Accès aux rapports financiers</div>
              </div>
            </div>
            <div className="modal-actions">
              <button 
                className="btn-secondary"
                onClick={() => setSelectedUser(null)}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="app">
      <Header />
      <Navigation />
      <main className="app-main">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;