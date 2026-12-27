import { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'fr';

/* English text is the key, so components stay readable. Add new visible text here. \u00a0 keeps French punctuation on its line. */
export const FR: Record<string, string> = {
  // Navigation and controls
  'Home': 'Accueil', 'Work': 'Projets', 'More projects': 'Autres projets', 'About': 'À propos', 'Contact': 'Contact',
  'Main': 'Navigation principale', 'Menu': 'Menu', 'Skip to content': 'Aller au contenu', 'Language': 'Langue',
  'Switch to light mode': 'Passer en mode clair', 'Switch to dark mode': 'Passer en mode sombre',
  // Hero and clock
  'I build web apps you can try. Developer in {location}.': 'Je crée des applications web que vous pouvez essayer. Développeur au {location}.',
  'See the work': 'Voir les projets', 'Morocco 🇲🇦': 'Maroc 🇲🇦', 'Casablanca, Morocco': 'Casablanca, Maroc', 'Local time': 'Heure locale',
  // Skills (product and technology names stay as they are)
  'Skills': 'Compétences', 'Authentication': 'Authentification', 'API Integration': 'Intégration d’API',
  'Database Integration': 'Intégration de bases de données', 'Creative Coding': 'Code créatif', 'Progressive Web Apps': 'Applications web progressives',
  'Frontend Development': 'Développement front-end', 'Responsive Web Design': 'Design web responsive', 'UI/UX Design': 'Design UI/UX',
  'Interactive Web Development': 'Développement web interactif', 'Web Application Development': 'Développement d’applications web',
  // Projects
  'Selected work': 'Projets choisis',
  'An AI listening companion for everyday feelings, in four languages.': 'Un compagnon d’écoute par IA pour les émotions du quotidien, en quatre langues.',
  'I replaced canned keyword replies with Gemini behind a Supabase server function, so the API key stays out of the browser. It is not a therapist or doctor.': 'J’ai remplacé les réponses préprogrammées par mots-clés par Gemini, appelé via une fonction serveur Supabase\u00a0: la clé API n’est jamais exposée dans le navigateur. Ce n’est ni un thérapeute ni un médecin.',
  'Can’t decide what to watch? Let your own Watchlist choose.': 'Vous hésitez sur le film à regarder\u00a0? Laissez votre propre Watchlist choisir.',
  'It reads a public Letterboxd watchlist and picks a film. No account or password needed.': 'L’application lit une watchlist Letterboxd publique et choisit un film. Aucun compte ni mot de passe requis.',
  'Read about it': 'En savoir plus', 'Visit site': 'Voir le site', 'Visit project': 'Voir le projet', 'Close': 'Fermer',
  '{name} on desktop': '{name} sur ordinateur', '{name} on a phone': '{name} sur téléphone',
  'Khatwa guest preview, with sample data': 'Aperçu invité de Khatwa, avec des données d’exemple',
  'Headline language': 'Langue du slogan', 'Pick a sample film': 'Tirer un film au sort', 'Tonight: ?': 'Ce soir\u00a0: ?',
  'Spirited Away': 'Le Voyage de Chihiro', 'Arrival': 'Premier Contact', 'Amélie': 'Le Fabuleux Destin d’Amélie Poulain',
  'IN DEVELOPMENT': 'EN DÉVELOPPEMENT',
  'A planner meant to connect long-term vision to today’s task, with AI-assisted planning. I’m a co-creator, and it isn’t finished yet.': 'Un outil de planification pensé pour relier la vision à long terme à la tâche du jour, avec l’aide de l’IA. J’en suis cocréateur, et il n’est pas encore terminé.',
  // About
  'I like turning an idea into something people can open and use.': 'J’aime transformer une idée en quelque chose que l’on peut ouvrir et utiliser.',
  'Interface': 'Interface', 'Data and AI': 'Données et IA', 'Workflow': 'Outils',
  // Contact and footer
  'Have something in mind? Let’s talk.': 'Un projet en tête\u00a0? Parlons-en.',
  'Email': 'E-mail', 'View profile': 'Voir le profil', 'Not added yet': 'Pas encore ajouté', 'Email me': 'M’écrire',
  'Find me on GitHub': 'Retrouvez-moi sur GitHub', 'Copy email': 'Copier l’e-mail', 'Email copied': 'E-mail copié',
  'Copy failed. Select the address instead.': 'La copie a échoué. Sélectionnez l’adresse à la main.',
  'Daoud Soulaimane — Morocco 🇲🇦': 'Daoud Soulaimane — Maroc 🇲🇦',
  'Explore the portfolio of Daoud Soulaimane, a developer from Morocco, showcasing creative projects, web development skills, technology experiments, MindCare AI, Letterboxd Plus and more.': 'Découvrez le portfolio de Daoud Soulaimane, développeur au Maroc : projets créatifs, compétences en développement web, expérimentations techniques, MindCare AI, Letterboxd Plus et plus encore.',
};

const translate = (lang: Lang) => (text: string) => (lang === 'fr' ? FR[text] ?? text : text);

export const I18n = createContext({ lang: 'en' as Lang, setLang: (_: Lang) => {}, t: translate('en') });
export const useI18n = () => useContext(I18n);

/* English for first visits; the choice is remembered */
export function useLanguage() {
  const [lang, setLang] = useState<Lang>(() => { try { return localStorage.getItem('lang') === 'fr' ? 'fr' : 'en'; } catch { return 'en'; } });
  const t = translate(lang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.querySelector('meta[name=description]')?.setAttribute('content', t('Explore the portfolio of Daoud Soulaimane, a developer from Morocco, showcasing creative projects, web development skills, technology experiments, MindCare AI, Letterboxd Plus and more.'));
    try { localStorage.setItem('lang', lang); } catch { /* storage blocked */ }
  }, [lang]);
  return { lang, setLang, t };
}
