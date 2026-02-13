import React from 'react';
import '../../pages/Service/ServicesPage.css'
import { Link } from 'react-router-dom';
import { ButtomGet } from '../ButtomGet/ButtomGet';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const Service = () => (
    <section className="servicios" id="servicios">
        <h2 className="heading">
            <FormattedMessage
                id='services'
                defaultMessage='Services'
            />
        </h2>
        <div className="row">
            <div className="columns" data-aos="fade-up" data-aos-delay="200">
                <i className="fas fa-laptop"></i>
                <h3>
                    <FormattedMessage
                        id='development'
                        defaultMessage='ADesign UX/UIboult me'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='development-info'
                        defaultMessage=' Offrez à vos utilisateurs une expérience inoubliable,Conception d’interfaces attractives pour les utilisateurs web et mobiles, en valorisant au maximum la marque ou le produit que le client souhaite mettre en avant sur son site'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="300">
                <i className="fas fa-drafting-compass"></i>
                <h3>
                    <FormattedMessage
                        id='design'
                        defaultMessage='Web development'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='design-info'
                        defaultMessage='Transformez vos idées en réalité,Développement complet d’applications web full stack en utilisant divers langages et technologies de programmation, avec intégration de bases de données et API sécurisées pour un produit fiable et performant.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="400">
                <i className="fas fa-chart-line"></i>
                <h3>
                    <FormattedMessage
                        id='marketing'
                        defaultMessage='Intelligence Artificielle & Automatisation'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='marketing-info'
                        defaultMessage='Réalisation de projets innovants utilisant des agents IA pour l’analyse de CV, d’emails et la génération automatique de documents, avec des méthodes issues de bootcamps compétitifs et pratiques professionnelles.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="450">
                <i className="fas fa-database"></i>
                <h3>
                    <FormattedMessage
                        id='data-management'
                        defaultMessage='Gestion des DonnÃ©es'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='data-management-info'
                        defaultMessage='Conception et gestion de bases de donnÃ©es relationnelles avec MySQL et de bases NoSQL avec MongoDB, pour un stockage structurÃ©, sÃ©curisÃ© et adaptÃ© aux besoins du projet.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="500">
                <i className="fas fa-wrench"></i>
                <h3>
                    <FormattedMessage
                        id='maintenance'
                        defaultMessage='Maintenance & Sécurité'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='maintenance-info'
                        defaultMessage='Maintenance et sécurisation des applications web, correction des bugs, mise à jour des contenus, optimisation des performances et gestion des rôles utilisateurs.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="600">
                <i className="fas fa-search"></i>
                <h3>
                    <FormattedMessage
                        id='seo'
                        defaultMessage='Référencement & Visibilité'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='seo-info'
                        defaultMessage='Optimisation SEO pour améliorer la visibilité des sites web dans les moteurs de recherche et offrir une navigation agréable et fluide aux visiteurs.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="700">
                <i className="fas fa-tachometer-alt"></i>
                <h3>
                    <FormattedMessage
                        id='optimization'
                        defaultMessage='Optimisation Web Avancée'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='optimization-info'
                        defaultMessage='Optimisation complète des pages pour un chargement rapide, images compressées et code propre, afin de fournir une expérience fluide et agréable aux utilisateurs.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="800">
                <i className="fas fa-project-diagram"></i>
                <h3>
                    <FormattedMessage
                        id='uml-design'
                        defaultMessage='Conception UML'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='uml-design-info'
                        defaultMessage='Modélisation UML complète des besoins fonctionnels et techniques avec diagrammes de cas d’utilisation, classes et séquences pour structurer efficacement le projet.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="900">
                <i className="fas fa-tasks"></i>
                <h3>
                    <FormattedMessage
                        id='scrum-management'
                        defaultMessage='Gestion de Projet en méthodologie Agile Scrum.'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='scrum-management-info'
                        defaultMessage='Organisation et suivi des projets selon la méthode Scrum: planification des sprints, gestion du backlog, coordination d’équipe et livraisons progressives orientées résultats.'
                    />
                </p>
            </div>
        </div>
        <div className='portafolio-btn'>
            <Link to="/service">
                <ButtomGet/>
            </Link>
        </div>
    </section>
);

export default React.memo(Service);
