import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Resources de traduction simplifiées pour tester
const resources = {
  fr: {
    translation: {
      common: {
        save: "Enregistrer",
        cancel: "Annuler", 
        delete: "Supprimer",
        edit: "Modifier",
        create: "Créer",
        loading: "Chargement...",
        search: "Rechercher",
        welcome: "Bienvenue, {{name}}",
        logout: "Déconnexion",
        login: "Connexion"
      },
      nav: {
        dashboard: "Tableau de bord",
        users: "Utilisateurs", 
        courses: "Cours",
        financial: "Financier",
        settings: "Paramètres"
      },
      dashboard: {
        title: "Aperçu de la plateforme",
        totalUsers: "Utilisateurs totaux",
        totalCourses: "Cours totaux",
        totalRevenue: "Revenu total",
        activeEnrollments: "Inscriptions actives",
        platformEarnings: "Revenus de la plateforme",
        completionRate: "Taux d'achèvement",
        recentUsers: "Utilisateurs récents",
        recentActivity: "Activité récente"
      },
      users: {
        title: "Gestion des utilisateurs",
        addUser: "Ajouter un utilisateur",
        name: "Nom",
        email: "Email",
        role: "Rôle",
        status: "Statut",
        lastLogin: "Dernière connexion",
        actions: "Actions",
        registrationDate: "Date d'inscription"
      },
      roles: {
        super_admin: "Super Administrateur",
        instructor: "Instructeur",
        student: "Étudiant",
        support_admin: "Administrateur Support",
        content_admin: "Administrateur Contenu",
        financial_admin: "Administrateur Financier"
      },
      status: {
        active: "Actif",
        inactive: "Inactif",
        published: "Publié",
        draft: "Brouillon",
        pending: "En attente",
        approved: "Approuvé",
        rejected: "Rejeté"
      },
      adminRoles: {
        super_admin: "Super Administrateur",
        support_admin: "Administrateur Support", 
        content_admin: "Administrateur Contenu",
        financial_admin: "Administrateur Financier",
        instructor: "Instructeur",
        student: "Étudiant"
      },
      permissions: {
        view_users: "Voir les utilisateurs",
        manage_users: "Gérer les utilisateurs",
        view_courses: "Voir les cours",
        manage_courses: "Gérer les cours",
        approve_courses: "Approuver les cours",
        view_financial: "Voir les finances",
        manage_financial: "Gérer les finances",
        view_enrollments: "Voir les inscriptions",
        manage_enrollments: "Gérer les inscriptions",
        view_settings: "Voir les paramètres",
        manage_settings: "Gérer les paramètres",
        process_payouts: "Traiter les paiements",
        view_transactions: "Voir les transactions"
      },
      access: {
        unauthorized: "Accès non autorisé",
        insufficient_permissions: "Permissions insuffisantes",
        manage_roles: "Gérer les rôles",
        role_management: "Gestion des rôles",
        assign_role: "Attribuer un rôle",
        current_role: "Rôle actuel",
        available_roles: "Rôles disponibles",
        user_permissions: "Permissions utilisateur"
      },
      login: {
        submit: "Se connecter",
        credentials: "Identifiants de démonstration",
        demoEmail: "superadmin@yekola.online",
        demoPassword: "admin123"
      },
      instructor: {
        dashboard: "Tableau de bord Instructeur",
        my_courses: "Mes cours",
        my_students: "Mes étudiants",
        earnings: "Mes revenus"
      },
      approval: {
        instructors: "Approbation des instructeurs",
        courses: "Approbation des cours",
        pending_approval: "En attente d'approbation",
        approved: "Approuvé",
        rejected: "Rejeté",
        feedback: "Feedback",
        approve: "Approuver",
        reject: "Rejeter",
        review: "Examiner"
      }
    }
  },
  en: {
    translation: {
      common: {
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        loading: "Loading..."
      },
      nav: {
        dashboard: "Dashboard",
        users: "Users",
        courses: "Courses",
        financial: "Financial",
        settings: "Settings"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: "fr",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

export default i18n;