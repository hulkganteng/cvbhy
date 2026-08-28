import { useEffect } from 'react';
import profile from '../data/profile.json';

const setMeta = (selector, attr, value) => {
    if (!value) return;
    let el = document.head.querySelector(selector);
    if (!el) {
        el = document.createElement('meta');
        const match = selector.match(/="([^"]+)"/);
        if (match) {
            el.setAttribute(selector.includes('property=') ? 'property' : 'name', match[1]);
        }
        document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
};

const SEO = () => {
    useEffect(() => {
        const { seo, name, tagline } = profile;
        if (!seo) return;

        document.title = seo.title || `${name} | ${tagline}`;

        setMeta('meta[name="description"]', 'content', seo.description);
        setMeta('meta[name="keywords"]', 'content', seo.keywords);
        setMeta('meta[name="author"]', 'content', name);

        setMeta('meta[property="og:title"]', 'content', seo.title);
        setMeta('meta[property="og:description"]', 'content', seo.description);
        setMeta('meta[property="og:type"]', 'content', 'website');
        if (seo.ogImage) setMeta('meta[property="og:image"]', 'content', seo.ogImage);
        if (seo.siteUrl) setMeta('meta[property="og:url"]', 'content', seo.siteUrl);
    }, []);

    return null;
};

export default SEO;
