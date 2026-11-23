export type PortfolioProject = {
  title: string;
  year: string;
  technologies: string[];
  image: string;
};

const common = ['HTML5', 'CSS3', 'JS', 'PHP'];

export const portfolioProjects: PortfolioProject[] = [
  { title: 'Karnaval.com', year: '2016', technologies: common, image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/15c9d4d147f3aa15cca3599b007c2a66.png' },
  { title: 'Genç İletişimciler Yarışması', year: '2016', technologies: common, image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/1166a34ba50651896bc0d9a3bbf0d3f0.png' },
  { title: 'Kässbohrer', year: '2017', technologies: common, image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/06141c5a3699d2d3349062b67182f33f.png' },
  { title: 'Aydın Doğan Vakfı Dijital Arşiv', year: '2017', technologies: common, image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/c9132b3981c09737bee167e026c146d8.png' },
  { title: 'Webee', year: '2018', technologies: common, image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/41ab7fd362d2a38238d90f8a211b1e93.png' },
  { title: 'Dialook', year: '2019', technologies: common, image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/bc3fa0d436bf129fa694bf948a65e4cc.png' },
  { title: 'Kfzteile24', year: '2021', technologies: ['PHP', 'Symfony'], image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/4923517de0c49d9cc5b3c4ed919cbe2e.png' },
  { title: 'Zenbase', year: '2021', technologies: ['HTML5', 'CSS3', 'JS', 'React'], image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/2ebb1fbeb1afe8a8ef787820dfc89475.png' },
  { title: 'Desk-In', year: '2022', technologies: [...common, 'React'], image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/23caebc4ecc0707cb83dedf7b43a04c7.png' },
  { title: 'Kiwi', year: '2025', technologies: common, image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/ebe8e7da31f441d7f17fda8ef8632f7c.png' },
  { title: 'Pow', year: '2026', technologies: ['HTML5', 'CSS3', 'JS', 'React'], image: 'https://horizons-cdn.hostinger.com/2a12abb5-0c9f-4b6f-8e46-132a69039cd4/a2a62d1c5dd499f9ef818434b0f75cfa.png' },
];
