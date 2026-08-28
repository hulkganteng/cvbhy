// Centralized icon mapping. Add icons here as needed.
import {
    SiReact,
    SiPhp,
    SiLaravel,
    SiHtml5,
    SiCss3,
    SiNodedotjs,
    SiCoreldraw,
    SiTailwindcss,
    SiJavascript,
    SiTypescript,
    SiExpress,
    SiMysql,
    SiGit,
    SiGithub,
    SiFigma,
    SiVite,
    SiNextdotjs,
    SiMongodb,
    SiPostgresql,
} from 'react-icons/si';

import {
    HiCode,
    HiLightningBolt,
    HiSparkles,
    HiMail,
    HiLocationMarker,
    HiPhone,
    HiAcademicCap,
    HiBriefcase,
    HiBadgeCheck,
    HiArrowRight,
    HiDownload,
    HiExternalLink,
    HiX,
    HiPaperAirplane,
    HiCalendar,
} from 'react-icons/hi';

import {
    FaGithub,
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaTwitter,
    FaWhatsapp,
    FaYoutube,
    FaTiktok,
    FaDiscord,
} from 'react-icons/fa';

const icons = {
    // Brands / Tech
    SiReact,
    SiPhp,
    SiLaravel,
    SiHtml5,
    SiCss3,
    SiNodedotjs,
    SiCoreldraw,
    SiTailwindcss,
    SiJavascript,
    SiTypescript,
    SiExpress,
    SiMysql,
    SiGit,
    SiGithub,
    SiFigma,
    SiVite,
    SiNextdotjs,
    SiMongodb,
    SiPostgresql,

    // UI / Heroicons
    HiCode,
    HiLightningBolt,
    HiSparkles,
    HiMail,
    HiLocationMarker,
    HiPhone,
    HiAcademicCap,
    HiBriefcase,
    HiBadgeCheck,
    HiArrowRight,
    HiDownload,
    HiExternalLink,
    HiX,
    HiPaperAirplane,
    HiCalendar,

    // Social
    FaGithub,
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaTwitter,
    FaWhatsapp,
    FaYoutube,
    FaTiktok,
    FaDiscord,
};

/**
 * Resolve an icon component by its string name from data files.
 * Returns a fallback (HiSparkles) when not found so the UI never crashes.
 */
export const getIcon = (name) => icons[name] || icons.HiSparkles;

export default icons;
