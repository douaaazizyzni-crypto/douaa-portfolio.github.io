import React from 'react';
import './AboutPage.css'

/* Componet */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from "../../components/ParticlesBg/ParticleBackground";
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import cv from '../../cv/cv.pdf';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Img */
import imgabout from '../../img/home.jpeg';
import imgCertificate from '../../img/im12.jpeg';

const About = () => {
  return (
    <div>
      <HeaderPage />
      <ParticleBackground />

      <main>
        <section className="sobre-mi-seccion" id="sobre-mi">
          <div className="sobre-mi-container modern-about-layout">
            <div className="sobre-mi-img-container" data-aos="fade-right" data-aos-delay="250">
              <img src={imgabout} alt="Profile" className="sobre-mi-img" />

              <a href={cv} target="_blank" rel="noopener noreferrer" download="cv.pdf" className="btn-codigo cv buttonDownload">
                <FormattedMessage
                  id='btn-cv'
                  defaultMessage='Download CV'
                />
              </a>
            </div>

            <div className="sobre-mi-info about-card" data-aos="fade-left" data-aos-delay="300">
              <h2 className="about-title">
                <FormattedMessage
                  id='about'
                  defaultMessage='About me'
                />
              </h2>

              <p className="about-lead">
                <FormattedMessage
                  id='about-info-1'
                  defaultMessage="Je suis Douaa AZIZIANI, Développeuse Digital Web Full Stack en cours de formation à l’OFPPT, actuellement stagiaire en dernière année. Je conçois des applications web complètes, sécurisées et centrées sur les besoins réels des utilisateurs,afin de répondre efficacement aux attentes  et objectifs des clients"
                />
              </p>

              <div className="about-info-grid">
                <article className="about-info-item">
                  <h3>Formation & Certification</h3>
                  <p>
                    <FormattedMessage
                      id='about-info-2'
                      defaultMessage="En cours de formation en Développement Digital (OFPPT), j’ai également obtenu un certificat de participation à une compétition Bootcamp organisée par Wafa Immobilier en collaboration avec INJAZ Al Maghrib."
                    />
                  </p>
                </article>

                <article className="about-info-item">
                  <h3>Expérience Projet</h3>
                  <p>
                    <FormattedMessage
                      id='about-info-3'
                      defaultMessage="J’ai réalisé des projets web full stack avec gestion des rôles, bases de données, API et sécurité. Ces expériences ont renforcé ma capacité à collaborer en équipe, répondre à des contraintes concrètes et livrer des solutions fiables de bout en bout."
                    />
                  </p>
                </article>
              </div>

              <p className="about-focus-note">
                <FormattedMessage
                  id='my-description'
                  defaultMessage='Sérieuse, organisée et engagée, je m’investis pleinement dans les projets qui me sont confiés. Mon objectif est d’intégrer un environnement professionnel stimulant afin de mettre mes compétences au service de projets innovants et de continuer à évoluer dans le domaine du développement web.'
                />
              </p>
            </div>
          </div>

          <div className="certificate-section" data-aos="fade-up" data-aos-delay="200">
            <h2 className="heading">Certificat Bootcamp</h2>
            <div className="certificate-slot">
              <img src={imgCertificate} alt="Certificat Bootcamp" className="certificate-image" />
            </div>
          </div>

          <div className="skill-seccion">
            <h1 className="heading">Skills</h1>
            <div className="skill-container">
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="HTML" className="skills-img icon-li" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" title="HTML5" />
                <h2 className="skill-name">HTML</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-1'
                    defaultMessage='Solide expérience en HTML pour structurer des pages web modernes, accessibles et responsives.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-up" data-aos-delay="300">
                <img alt="CSS" className="skills-img icon-li" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" title="CSS3" />
                <h2 className="skill-name">CSS</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-2'
                    defaultMessage='Création d’interfaces propres et responsives en utilisant CSS et des techniques modernes de design.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-right" data-aos-delay="300">
                <img alt="Js" className="skills-img icon-li" src="https://cdn.iconscout.com/icon/free/png-256/javascript-2752148-2284965.png" title="Java Script" />
                <h2 className="skill-name">Javascript</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-3'
                    defaultMessage='Utilisation avancée de JavaScript pour les interactions front-end, la manipulation du DOM et la communication avec les API.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="Sass" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" title="Sass" />
                <h2 className="skill-name">Sass</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-4'
                    defaultMessage='Utilisation de Sass pour organiser et optimiser le code CSS, facilitant la maintenance et la scalabilité des styles.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-down" data-aos-delay="300">
                <img alt="Bootstrap" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" title="Bootstrap" />
                <h2 className="skill-name">Bootstrap</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-5'
                    defaultMessage='Utilisation de Bootstrap pour créer rapidement des interfaces professionnelles et responsives, en s’appuyant sur un système de classes prédéfini qui simplifie le développement et permet un gain de temps considérable.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-right" data-aos-delay="300">
                <img alt="jQuery" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-plain-wordmark.svg" title="jQuery" />
                <h2 className="skill-name">jQuery</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-6'
                    defaultMessage='Utilisation de jQuery pour simplifier la manipulation du DOM et la gestion des événements.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-right" data-aos-delay="300">
                <img alt="react" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" title="jQuery" />
                <h2 className="skill-name">ReactJs</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-7'
                    defaultMessage='Développement d’interfaces dynamiques et modulaires avec React.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-up" data-aos-delay="300">
                <img alt="nodejs" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" title="jQuery" />
                <h2 className="skill-name">NodeJs</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-8'
                    defaultMessage='Connaissances de base en Node.js pour comprendre les environnements JavaScript côté serveur.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="express" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" title="jQuery" />
                <h2 className="skill-name">Express</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-9'
                    defaultMessage='Utilisation d’Express pour structurer des API et gérer les routes serveur.'
                  />
                </p>
              </div>

              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img
                  alt="mysql"
                  className="skills-img"
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
                  title="MySQL"
                />
                <h2 className="skill-name">MySQL</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-mysql'
                    defaultMessage='Gestion de bases de données relationnelles avec MySQL, création de tables et requêtes SQL.'
                  />
                </p>
              </div>

              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img
                  alt="mongodb"
                  className="skills-img"
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
                  title="MongoDB"
                />
                <h2 className="skill-name">MongoDB</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-mongodb'
                    defaultMessage='Utilisation de MongoDB pour des bases de données NoSQL et la gestion de documents JSON.'
                  />
                </p>
              </div>

              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img
                  alt="php"
                  className="skills-img"
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"
                  title="PHP"
                />
                <h2 className="skill-name">PHP</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-php'
                    defaultMessage='Développement côté serveur avec PHP pour générer des pages web dynamiques.'
                  />
                </p>
              </div>

              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img
                  alt="python"
                  className="skills-img"
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                  title="Python"
                />
                <h2 className="skill-name">Python</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-python'
                    defaultMessage='Programmation Python pour le développement, l’automatisation et le traitement de données.'
                  />
                </p>
              </div>

              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img
                  alt="laravel"
                  className="skills-img"
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg"
                  title="Laravel"
                />
                <h2 className="skill-name">Laravel</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-laravel'
                    defaultMessage='Framework PHP pour le développement web structuré, MVC et gestion avancée des routes.'
                  />
                </p>
              </div>

              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img
                  alt="cloud"
                  className="skills-img"
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg"
                  title="Cloud"
                />
                <h2 className="skill-name">Cloud</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-claude'
                    defaultMessage='Connaissances des services Cloud pour l’hébergement, le déploiement et l’amélioration de la disponibilité des applications.'
                  />
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ScrollToTop />
      <Footer />
    </div>
  )
}

export default About;
