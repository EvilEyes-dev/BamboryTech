function Services() {
    const services = [
        {
            title: "Création de sites web",
            description: "Nous créons des sites web modernes, rapides, responsive et adaptés àvotre entreprise."
        },
        {
            title: "Développement d'applications web",
            description: "Nous développons des applications intéractives et performantes."

        },
        {
            title: "Maintenance et support",
            description: "Nous assurons la maintenance et le support de vos projets pour garantir leur bon fonctionnement."
        }
    ]

    return (
        <section className="service" id="services">
            <h2>Nos Services</h2>
            <p className="services-subtitle">
                Nous accompagnons les entreprises dans leur transformation digitale en offrant des services de qualité adaptés à leurs besoins.
            </p>

            <div className="cards">
                {services.map((service, index) => (
                    <div className="card" key = {index}>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

    export default Services