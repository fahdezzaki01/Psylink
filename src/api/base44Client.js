import { db } from './localDb';

const USER_KEY = 'psylink_user';

const chatbotReply = (prompt) => {
  const msg = prompt.toLowerCase();

  if (/suicide|me tuer|mourir|fin de vie|plus envie de vivre|mettre fin/.test(msg)) {
    return "Je suis vraiment touché(e) par ce que vous partagez. Si vous pensez à vous faire du mal, appelez **le 3114** maintenant — c'est le numéro national de prévention du suicide, disponible 24h/24, gratuit et confidentiel. Des professionnels bienveillants sont là pour vous. 💙\n\nSi vous souhaitez continuer à en parler ici aussi, je suis là.";
  }

  if (/anxieu|angoisse|panique|attaque de panique|stress intense/.test(msg)) {
    return "L'anxiété peut être très difficile à vivre. Essayons ensemble un exercice de respiration :\n\n1. **Inspirez** lentement par le nez — 4 secondes\n2. **Retenez** — 4 secondes\n3. **Expirez** doucement par la bouche — 6 secondes\n4. Répétez 5 fois\n\nComment vous sentez-vous ? Je suis là si vous voulez parler de ce qui vous préoccupe. 🌬️";
  }

  if (/dépressif|dépression|triste|mélancolie|vide|sans espoir|rien ne va/.test(msg)) {
    return "Ce que vous décrivez semble très lourd à porter, et je vous entends.\n\nLa tristesse profonde mérite d'être prise au sérieux. N'hésitez pas à consulter un professionnel de santé mentale — c'est un acte de courage. L'espace anonyme de Psylink peut aussi vous permettre de partager avec d'autres personnes qui comprennent. 🌱";
  }

  if (/dormir|sommeil|insomnie|nuit blanche|réveille la nuit/.test(msg)) {
    return "Les troubles du sommeil impactent beaucoup notre bien-être. Quelques pistes qui peuvent aider :\n\n- Maintenir des horaires de coucher réguliers\n- Éviter les écrans 1h avant de dormir\n- Une courte méditation ou de la musique douce\n- Limiter la caféine après 14h\n\nSi le problème dure plus de 2 semaines, un médecin peut vous accompagner. 🌙";
  }

  if (/seul|isolé|personne ne comprend|abandonné|rupture|séparation/.test(msg)) {
    return "Se sentir seul(e) est une douleur réelle, et vos sentiments sont tout à fait valides.\n\nL'espace anonyme de Psylink peut être un bon endroit pour partager et trouver des personnes qui vivent des choses similaires. Vous n'êtes pas seul(e). 🤝";
  }

  if (/études|examens|université|pression scolaire|burnout|surmenage/.test(msg)) {
    return "La pression des études peut être épuisante. Quelques conseils :\n\n- Découpez vos tâches en petites étapes\n- Faites des pauses régulières (méthode Pomodoro : 25 min travail / 5 min pause)\n- Parlez-en à quelqu'un de confiance ou à votre université\n- N'oubliez pas de dormir — le cerveau consolide les apprentissages pendant le sommeil\n\nComment puis-je vous aider davantage ? 📚";
  }

  if (/respir|méditation|relaxation|me calmer|exercice/.test(msg)) {
    return "Voici un exercice de cohérence cardiaque simple :\n\n- Inspirez pendant **5 secondes**\n- Expirez pendant **5 secondes**\n- Répétez pendant **5 minutes**\n\nFaire cela 3 fois par jour a des effets prouvés sur le stress et l'anxiété. Essayez maintenant si vous voulez ! 🌸";
  }

  if (/psychologue|thérapeute|psychiatre|professionnel|consulter/.test(msg)) {
    return "Consulter un professionnel est une excellente et courageuse décision. Votre médecin généraliste peut vous orienter vers un psychologue ou psychiatre.\n\nPsylink collabore aussi avec des universités partenaires qui proposent parfois des consultations accessibles aux étudiants. Consultez la page Partenariats pour en savoir plus. 🌱";
  }

  if (/bien|mieux|heureux|content|soulagé|bonne journée/.test(msg)) {
    return "C'est merveilleux d'entendre ça ! 🌸 Prendre soin de son bien-être au quotidien est si important.\n\nY a-t-il quelque chose de particulier qui vous a aidé à vous sentir mieux ? Partager ce qui fonctionne peut aussi aider d'autres personnes.";
  }

  if (/bonjour|salut|hello|bonsoir/.test(msg)) {
    return "Bonjour ! Je suis votre assistant Psylink. 🌸\n\nJe suis là pour vous écouter, vous accompagner et vous orienter. N'hésitez pas à me parler de ce que vous ressentez, à demander des exercices de relaxation, ou à poser des questions sur la santé mentale.\n\n**Je ne suis pas un professionnel de santé**, mais je peux vous aider à trouver les bonnes ressources. Comment puis-je vous aider aujourd'hui ?";
  }

  const defaults = [
    "Je vous entends, et vos sentiments sont valides. Voulez-vous me parler davantage de ce que vous vivez ? Je suis là pour vous. 🌸",
    "Merci de partager cela avec moi. Pouvez-vous m'en dire un peu plus ? Je souhaite vraiment comprendre ce que vous traversez.",
    "Ce que vous décrivez mérite toute l'attention. N'hésitez pas à explorer l'espace anonyme pour partager avec notre communauté, ou à contacter un professionnel si vous en ressentez le besoin. 💙",
    "Je suis là pour vous écouter sans jugement. Qu'est-ce qui vous pèse le plus en ce moment ?",
  ];
  return defaults[Math.floor(Math.random() * defaults.length)];
};

export const base44 = {
  entities: db,

  auth: {
    me: () => {
      const raw = localStorage.getItem(USER_KEY);
      if (!raw) throw Object.assign(new Error('Not authenticated'), { status: 401 });
      return JSON.parse(raw);
    },
    updateMe: (data) => {
      const existing = JSON.parse(localStorage.getItem(USER_KEY) || '{}');
      const updated = { ...existing, ...data };
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
      return updated;
    },
    logout: () => {
      localStorage.removeItem(USER_KEY);
      window.location.reload();
    },
    redirectToLogin: () => {
      localStorage.removeItem(USER_KEY);
      window.location.reload();
    },
  },

  integrations: {
    Core: {
      InvokeLLM: async ({ prompt }) => {
        await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
        return chatbotReply(prompt);
      },
    },
  },
};
