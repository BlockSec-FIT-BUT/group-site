// Edit the group's identity and navigation here. Paths start at the site root;
// the GitHub Pages repository prefix is added automatically.
export const site = {
  title: 'BlockSec@FIT',
  description: 'Blockchains & System Security @ FIT. Research on secure, scalable, and privacy-preserving decentralized systems at Brno University of Technology.',
  lang: 'en',
  // Based on the official group profile; see docs/content-sources.md.
  home: {
    // Official full group name, rendered in FIT title boxes.
    title: 'Blockchains & System Security @ FIT',
    introduction: 'We study secure, scalable, and privacy-preserving decentralized systems at the Faculty of Information Technology, Brno University of Technology.',
  },
  // Faculty identity shown in the header and footer (official FIT contact details).
  faculty: {
    name: 'Faculty of Information Technology',
    university: 'Brno University of Technology',
    address: ['Božetěchova 2', '612 00 Brno', 'Czech Republic'],
    links: [
      { title: 'Official group page', url: 'https://www.fit.vut.cz/research/group/blocksec%40fit/.en' },
      { title: 'Department of Intelligent Systems', url: 'https://www.fit.vut.cz/units/uits/.en' },
      { title: 'Faculty of Information Technology', url: 'https://www.fit.vut.cz/.en' },
    ],
  },
  navigation: [
    { title: 'Home', url: '/' },
    { title: 'Projects', url: '/projects/' },
    { title: 'People', url: '/people/' },
    { title: 'Publications', url: '/publications/' },
    { title: 'News', url: '/news/' },
    { title: 'Contact', url: '/contact/' },
  ],
};
