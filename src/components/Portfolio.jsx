function Portfolio() {

  const projects = [
    {
        title: "Site Restaurant",
        description: "Création d'un site vitrine pour un restaurant local, avec un design moderne.",
        image: "../img/r.jpg"
    },
    {
      title: "To-do app",
      description: "Développement d'une application web pour la gestion de tâches et de projets.",
      image: "../img/t.jpg"
    },
    {
      title: "E-commerce",
      description: "Création d'une boutique en ligne pour une entreprise de vente de produits artisanaux.",
      image: "../img/e.jpg"
    }
  ]

  return (
    <section className="portfolio" id="portfolio">
      <h2>Projets de démonstration</h2>
      <p className="portfolio-subtitle">
        Quelques réalisations pour vous donner une idée de notre savoir-faire et de notre créativité. 
        Nous sommes fiers de chaque projet que nous avons réalisé et nous sommes impatients de collaborer avec vous pour créer quelque chose d'exceptionnel.
      </p>

      <div className="portfolio-cards">
        {projects.map((project, index) => (
          <div className="portfolio-card" key={index}>
            <img src={project.image} alt={project.title} />

            <div className="portfolio-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <a href="#" className="project-link">
                Voir le projet
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Portfolio