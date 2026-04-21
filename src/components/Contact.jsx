function Contact () {
    return (
        <section className="contact" id="contact">
            <h2>Parlons de votre projet</h2>
            <p className="contact-subtitle">
                Contactez-nous pour discuter de votre projet ou simplement en savoir plus sur nos services. 
                Nous sommes impatients de collaborer avec vous pour créer quelque chose d'exceptionnel.
            </p>

            <div className="contact-container">
                {/* FORMULAIRE DE CONTACT */}
                <form className="contact-form">
                    <input type="text" placeholder="Votre Nom" required />
                    <input type="email" placeholder="Votre Email" required />
                    <textarea placeholder="Votre message"></textarea>

                    <button className="btn primary">Soumettre</button>
                </form>

                {/* INFORMATIONS DE CONTACT */}
                <div className="contact-info">
                    <h3>Contact rapide</h3>
                    <p>Email : contact@bamboryTech.com</p>
                    <p>Téléphone : +224 621 85 95 40</p>

                    <a href="https://wa.me/224621859540" className="whatsapp-btn">WhatsApp</a>
                    
                </div>

            </div>

        </section>
    )
}

export default Contact