import { portfolioProjects } from '@/data/portfolio-projects';

const technologyIcons: Record<string, string> = {
  HTML5: 'html5',
  CSS3: 'css',
  JS: 'javascript',
  PHP: 'php',
  Symfony: 'symfony',
  React: 'react',
};

export function Portfolio() {
  return (
    <section className="section portfolio-section" id="projects">
      <div className="resume-title">
        <h2>Projects</h2>
      </div>
      <div className="portfolio-grid">
        {portfolioProjects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-card-copy">
              <span className="project-year">{project.year}</span>
              <h3>{project.title}</h3>
              <p>{project.title === 'Kfzteile24' ? 'Backend Development' : 'Full Stack Development'}</p>
              <ul className="project-technologies" aria-label="Technologies">
                {project.technologies.map((technology) => (
                  <li key={technology} title={technology}>
                    {technology === 'CSS3' ? (
                      <svg viewBox="0 0 480 544" width="28" height="28" role="img" aria-label="CSS3">
                        <path fill="#04a9d5" fillRule="evenodd" d="M0 0h480l-43.7 491.1L239.6 544 43.7 491.1z M85 100h310l-27.8 289-127.2 35.3-127.6-35.3-9.8-97.4h53l5.1 56.3 79.3 21.4 79.4-21.4 7.4-79.9H99.7l-4.6-53h236.5l5.6-62H89.7z" />
                      </svg>
                    ) : (
                      <img
                        src={`https://cdn.simpleicons.org/${technologyIcons[technology]}/04a9d5`}
                        alt={technology}
                        width="28"
                        height="28"
                        loading="lazy"
                      />
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="project-card-image">
              <img
                src={project.image}
                alt={`${project.title} project image`}
                loading="lazy"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
