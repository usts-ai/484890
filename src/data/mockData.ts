export const stats = [
  {
    id: 'users',
    label: 'Utilisateurs actifs',
    value: '12 847',
    change: '+18,4 %',
    trend: 'up' as const,
    color: '#98FF98',
  },
  {
    id: 'consultations',
    label: 'Consultations ce mois',
    value: '3 291',
    change: '+12,1 %',
    trend: 'up' as const,
    color: '#ADD8E6',
  },
  {
    id: 'formations',
    label: 'Formations completees',
    value: '8 456',
    change: '+24,7 %',
    trend: 'up' as const,
    color: '#E6E6FA',
  },
  {
    id: 'rgpd',
    label: 'Conformite RGPD',
    value: '99,2 %',
    change: '+0,8 %',
    trend: 'up' as const,
    color: '#7DD3A0',
  },
];

export const activityData = [
  { mois: 'Jan', patients: 1240, praticiens: 320 },
  { mois: 'Fev', patients: 1380, praticiens: 345 },
  { mois: 'Mar', patients: 1520, praticiens: 368 },
  { mois: 'Avr', patients: 1680, praticiens: 392 },
  { mois: 'Mai', patients: 1890, praticiens: 410 },
  { mois: 'Juin', patients: 2100, praticiens: 435 },
];

export const nutritionData = [
  { semaine: 'S1', completes: 420, enCours: 180 },
  { semaine: 'S2', completes: 510, enCours: 150 },
  { semaine: 'S3', completes: 580, enCours: 120 },
  { semaine: 'S4', completes: 640, enCours: 95 },
];

export const modules = [
  {
    id: 'questionnaires',
    title: 'Questionnaires adaptatifs',
    description:
      'Parcours nutritionnels personnalises avec scoring intelligent et recommandations en temps reel.',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop',
    tag: 'Nouveau',
    progress: 78,
  },
  {
    id: 'praticiens',
    title: 'Espace praticiens',
    description:
      'Tableau de bord dedie aux professionnels de sante pour le suivi patient et la teleconsultation.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
    tag: 'Actif',
    progress: 92,
  },
  {
    id: 'b2b',
    title: 'Portail B2B entreprises',
    description:
      'Gestion des programmes bien-etre en entreprise, reporting RH et tableaux de bord dirigeants.',
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop',
    tag: 'En dev',
    progress: 45,
  },
];

export const recentActivities = [
  {
    id: 1,
    user: 'Dr. Sophie Martin',
    action: 'a valide un questionnaire nutritionnel',
    time: 'Il y a 5 min',
    avatar:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop',
  },
  {
    id: 2,
    user: 'Marie Dupont',
    action: 'a termine la formation Microbiote',
    time: 'Il y a 12 min',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop',
  },
  {
    id: 3,
    user: 'Entreprise NutriCorp',
    action: 'a active 50 nouveaux comptes B2B',
    time: 'Il y a 28 min',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop',
  },
  {
    id: 4,
    user: 'Dr. Thomas Leroy',
    action: 'a planifie une teleconsultation',
    time: 'Il y a 45 min',
    avatar:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=80&h=80&fit=crop',
  },
];

export const navItems = [
  { id: 'overview', label: 'Vue densemble' },
  { id: 'users', label: 'Utilisateurs' },
  { id: 'formations', label: 'Formations' },
  { id: 'modules', label: 'Modules' },
];

export const headerDropdowns = {
  plateforme: ['Tableau de bord', 'Analytics', 'Rapports RGPD'],
  gestion: ['Utilisateurs', 'Praticiens', 'Entreprises B2B'],
  contenu: ['Formations', 'Questionnaires', 'Ressources'],
};
