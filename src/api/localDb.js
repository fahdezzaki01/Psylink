const generateId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

const sortItems = (items, sortField = '-created_date') => {
  const desc = sortField.startsWith('-');
  const field = desc ? sortField.slice(1) : sortField;
  return [...items].sort((a, b) => {
    if (desc) return b[field] > a[field] ? 1 : -1;
    return a[field] > b[field] ? 1 : -1;
  });
};

const collection = (key, seed = []) => {
  const storageKey = `psylink_${key}`;

  const load = () => {
    const raw = localStorage.getItem(storageKey);
    if (raw !== null) return JSON.parse(raw);
    const seeded = seed.map(item => ({
      ...item,
      id: generateId(),
      created_date: new Date(Date.now() - Math.random() * 7 * 86400000).toISOString(),
    }));
    localStorage.setItem(storageKey, JSON.stringify(seeded));
    return seeded;
  };

  const save = (data) => localStorage.setItem(storageKey, JSON.stringify(data));

  return {
    list: (sortField = '-created_date', limit = 100) =>
      sortItems(load(), sortField).slice(0, limit),

    filter: (filters, sortField = '-created_date') =>
      sortItems(
        load().filter(item =>
          Object.entries(filters).every(([k, v]) => item[k] === v)
        ),
        sortField
      ),

    create: (data) => {
      const items = load();
      const newItem = { ...data, id: generateId(), created_date: new Date().toISOString() };
      items.unshift(newItem);
      save(items);
      return newItem;
    },

    update: (id, data) => {
      const items = load();
      const idx = items.findIndex(i => i.id === id);
      if (idx !== -1) {
        items[idx] = { ...items[idx], ...data };
        save(items);
        return items[idx];
      }
    },

    delete: (id) => save(load().filter(i => i.id !== id)),
  };
};

const SEED_PARTNERSHIPS = [
  {
    university_name: 'ESCA École de Management – Casablanca',
    description: "Partenariat actif pour l'accompagnement psychologique des étudiants en management et la promotion du bien-être sur le campus.",
    status: 'actif',
    website_url: 'https://www.esca.ma',
  },
  {
    university_name: 'EMSI – Casablanca',
    description: "Collaboration avec l'École Marocaine des Sciences de l'Ingénieur pour soutenir les étudiants face au stress et aux défis de la vie académique.",
    status: 'actif',
    website_url: 'https://www.emsi.ma',
  },
  {
    university_name: 'ENCG Casablanca',
    description: "Programme conjoint avec l'École Nationale de Commerce et de Gestion pour offrir des ressources en santé mentale aux étudiants en commerce.",
    status: 'actif',
    website_url: 'https://www.encg-casa.ac.ma',
  },
  {
    university_name: 'Mundiapolis Université – Casablanca',
    description: "Partenariat en cours de finalisation pour intégrer Psylink comme ressource officielle de soutien psychologique pour les étudiants de Mundiapolis.",
    status: 'en_discussion',
    website_url: 'https://www.mundiapolis.ma',
  },
];

const SEED_OPPORTUNITIES = [
  {
    title: 'Stage en psychologie clinique',
    type: 'stage',
    description:
      'Stage de 3 mois dans un centre de santé mentale à Casablanca. Supervision par des professionnels expérimentés.',
    location: 'Casablanca',
    deadline: new Date(Date.now() + 30 * 86400000).toISOString(),
    requirements: "Licence ou Master en psychologie. Maîtrise du français et de l'arabe.",
    contact_email: 'stages@psylink.ma',
    is_active: true,
  },
  {
    title: 'Bénévole – Écoute et soutien',
    type: 'bénévolat',
    description:
      'Rejoignez notre équipe de bénévoles pour offrir un soutien émotionnel à nos utilisateurs anonymes.',
    location: 'Télétravail',
    deadline: null,
    requirements: 'Formation en psychologie ou domaine connexe. Empathie et disponibilité.',
    contact_email: 'benevoles@psylink.ma',
    is_active: true,
  },
  {
    title: 'Formation – Premiers secours psychologiques',
    type: 'formation',
    description:
      "Formation intensive de 2 jours sur les premiers secours psychologiques. Certificat délivré à l'issue.",
    location: 'Rabat',
    deadline: new Date(Date.now() + 60 * 86400000).toISOString(),
    requirements: null,
    contact_email: 'formations@psylink.ma',
    is_active: true,
  },
  {
    title: 'Chercheur(e) associé(e) – Santé mentale & numérique',
    type: 'recherche',
    description:
      "Participation à une étude sur l'impact des plateformes numériques sur le bien-être des étudiants.",
    location: 'Rabat',
    deadline: new Date(Date.now() + 45 * 86400000).toISOString(),
    requirements: 'Master 2 ou Doctorat en psychologie, sociologie ou discipline connexe.',
    contact_email: 'recherche@psylink.ma',
    is_active: true,
  },
];

export const db = {
  AnonymousPost: collection('posts'),
  PostReply: collection('replies'),
  Partnership: collection('partnerships_v2', SEED_PARTNERSHIPS),
  Opportunity: collection('opportunities', SEED_OPPORTUNITIES),
};
