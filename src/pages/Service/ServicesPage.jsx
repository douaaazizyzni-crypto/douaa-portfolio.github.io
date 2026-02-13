import React from 'react';
import './ServicesPage.css'

/* Components */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from "../../components/ParticlesBg/ParticleBackground";
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import Accordion from './Accordion'

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const Services = () => {
  return (
    <div>
      <HeaderPage />
      <ParticleBackground />

      <main className="service-page">
        <section className="servicios" id="servicios">
          <h2 className="heading">
            <FormattedMessage
                id='services'
                defaultMessage='Nos Services'
            />
          </h2>
          <div className="row">
            <div className="columns" data-aos="fade-up" data-aos-delay="200">
              <i className="fas fa-laptop"></i>
              <h3>
                <FormattedMessage
                    id='development'
                    defaultMessage='Design UX/UI Sur-Mesure'
                />
              </h3>
              <p>
                <FormattedMessage
                    id='development-info'
                    defaultMessage='Conception d’interfaces attractives pour les utilisateurs web et mobiles, en valorisant au maximum la marque ou le produit que le client souhaite mettre en avant sur son site.'
                />
              </p>
            </div>

            <div className="columns" data-aos="fade-up" data-aos-delay="300">
              <i className="fas fa-drafting-compass"></i>
              <h3>
                <FormattedMessage
                    id='design'
                    defaultMessage='Développement Web Full Stack'
                />
              </h3>
              <p>
                <FormattedMessage
                    id='design-info'
                    defaultMessage='Développement complet d’applications web full stack en utilisant divers langages et technologies de programmation, avec intégration de bases de données et API sécurisées pour un produit fiable et performant.'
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
        </section>
<section className="preguntas">
  <h2 className="heading">
    <FormattedMessage
      id='services-questions'
      defaultMessage='Questions fréquentes'
    />
  </h2>

  <div className="accordion-container">

    <Accordion
      title={
        <FormattedMessage
          id='services-questions-1'
          defaultMessage='Quels types de services web sont proposés ?'
        />
      }
      content={
        <FormattedMessage
          id='services-questions-p1'
          defaultMessage='Création de sites web professionnels, applications web modernes, interfaces UX/UI, solutions full stack et optimisation des performances selon les besoins du client.'
        />
      }
      dataAos="fade-right"
      dataAosDelay="300"
    />

    <Accordion
      title={
        <FormattedMessage
          id='services-questions-2'
          defaultMessage='Les sites sont-ils adaptés aux mobiles et tablettes ?'
        />
      }
      content={
        <FormattedMessage
          id='services-questions-p2'
          defaultMessage='Oui, tous les sites sont conçus en responsive design afin de garantir une expérience fluide sur smartphones, tablettes et ordinateurs.'
        />
      }
      dataAos="fade-left"
      dataAosDelay="300"
    />

    <Accordion
      title={
        <FormattedMessage
          id='services-questions-3'
          defaultMessage='La maintenance du site est-elle incluse ?'
        />
      }
      content={
        <FormattedMessage
          id='services-questions-p3'
          defaultMessage='Une période de maintenance gratuite est incluse selon la formule choisie, permettant la correction des bugs, les mises à jour et l’amélioration de la sécurité.'
        />
      }
      dataAos="fade-right"
      dataAosDelay="300"
    />

    <Accordion
      title={
        <FormattedMessage
          id='services-questions-4'
          defaultMessage='Quels sont les délais de livraison ?'
        />
      }
      content={
        <FormattedMessage
          id='services-questions-p4'
          defaultMessage='Les délais de livraison varient selon la formule choisie, allant de 5 à 14 jours ouvrables.'
        />
      }
      dataAos="fade-left"
      dataAosDelay="300"
    />

    <Accordion
      title={
        <FormattedMessage
          id='services-questions-5'
          defaultMessage='Quels sont les moyens de paiement disponibles ?'
        />
      }
      content={
        <FormattedMessage
          id='services-questions-p5'
          defaultMessage='Le paiement peut être effectué par virement bancaire ou par tout autre moyen convenu avec le client.'
        />
      }
      dataAos="fade-right"
      dataAosDelay="300"
    />

  </div>
</section>
   <p className="numero"> Essential<span>DH</span>1500</p>
   <p className="numero">Professional<span>DH</span>4000</p>
    <p className="numero">Premium<span>DH</span>7000</p>


        {/* La section prix et FAQ reste inchangée, sauf si tu veux aussi reformuler */}
      </main>

      <ScrollToTop />
      <Footer />
    </div>
  )
}

export default Services;
