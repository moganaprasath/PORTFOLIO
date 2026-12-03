import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';

import '../styles/global.css';
import '../styles/components.css';
import '../styles/responsive.css';

import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpenText,
  BriefcaseBusiness,
  Calculator,
  ChartCandlestick,
  ChartLine,
  ChartPie,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Plus,
  Presentation,
  Scale,
  Sparkles,
  Sun,
  TrendingUp,
  Trophy,
  Users,
  Wrench,
  createIcons,
} from 'lucide';

import {
  renderAbout,
  renderContact,
  renderCredentials,
  renderEducation,
  renderExperience,
  renderHero,
  renderNav,
  renderProjects,
  renderResearch,
  renderScholarships,
  renderSkills,
} from './sections';
import {
  initActiveSection,
  initCopyEmail,
  initHeader,
  initMobileMenu,
  initProjectArchive,
} from './navigation';
import {
  applyStagger,
  initCountUp,
  initEntrance,
  initReveals,
  initScrollEffects,
  splitWords,
} from './animations';
import { initCursor, initMagnetic, initScrollProgress, initSpotlight } from './interactions';
import { initTheme } from './theme';

renderNav();
renderHero();
renderAbout();
renderSkills();
renderProjects();
renderResearch();
renderExperience();
renderEducation();
renderScholarships();
renderCredentials();
renderContact();
splitWords();
applyStagger();

createIcons({
  icons: {
    ArrowRight,
    ArrowUp,
    ArrowUpRight,
    Award,
    BookOpenText,
    BriefcaseBusiness,
    Calculator,
    ChartCandlestick,
    ChartLine,
    ChartPie,
    Check,
    Copy,
    Download,
    FileText,
    Github,
    Globe,
    GraduationCap,
    Landmark,
    Layers,
    Linkedin,
    Mail,
    MapPin,
    Moon,
    Plus,
    Presentation,
    Scale,
    Sparkles,
    Sun,
    TrendingUp,
    Trophy,
    Users,
    Wrench,
  },
  attrs: { 'stroke-width': '1.6' },
});

initTheme();
initHeader();
initMobileMenu();
initActiveSection();
initProjectArchive();
initCopyEmail();
initReveals();
initCountUp();
initScrollEffects();
initScrollProgress();
initCursor();
initMagnetic();
initSpotlight();
initEntrance();
