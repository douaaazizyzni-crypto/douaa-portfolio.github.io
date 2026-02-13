import React, { useState } from 'react'
import './ProjectPage.css';

/* Modal */
import Modal from "./Modal";

/* React router */
import { NavLink } from 'react-router-dom';

/* Componet */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from "../../components/ParticlesBg/ParticleBackground";
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';                  

/* Img */
const proyectsImg = require.context('../../img', true);

const Project = () => {
  const [estadoModal17, cambiarEstadoModal17] = useState(false);
  const [estadoModal14, cambiarEstadoModal14] = useState(false);
  const [estadoModal15, cambiarEstadoModal15] = useState(false);
  const [estadoModal16, cambiarEstadoModal16] = useState(false);
  const [estadoModal13, cambiarEstadoModal13] = useState(false);
  const [estadoModal12, cambiarEstadoModal12] = useState(false);
  const [estadoModal11, cambiarEstadoModal11] = useState(false);
  const [estadoModal10, cambiarEstadoModal10] = useState(false);
  const [estadoModal9, cambiarEstadoModal9] = useState(false);
  const [estadoModal8, cambiarEstadoModal8] = useState(false);
  const [estadoModal7, cambiarEstadoModal7] = useState(false);
  const [estadoModal6, cambiarEstadoModal6] = useState(false);
  const [estadoModal5, cambiarEstadoModal5] = useState(false);
  const [estadoModal3, cambiarEstadoModal3] = useState(false);
  const [activeImage, setActiveImage] = useState(null);

  const handleThumbClick = (event) => {
    const target = event.target;
    if (target && target.tagName === 'IMG') {
      setActiveImage(target.getAttribute('src'));
    }
  };

  const closeActiveImage = () => setActiveImage(null);

  return (
    <div>

      <HeaderPage />

      <ParticleBackground />

      <main>
        <section className="proyectos mas-proyect" id="proyectos">
          <h1 className="heading" data-section="Nav" data-value="projects">
            <FormattedMessage
              id='projects'
              defaultMessage='Projects'
            />
          </h1>
          <nav className="navbar nav-proj">
            <NavLink to="/project" offset={-150} duration={500}>
              <FormattedMessage
                id='site-web'
                defaultMessage='websites'
              />
            </NavLink>
            {/* <NavLink to="/project/app" offset={-150} duration={500}>
              Apps
            </NavLink>
            <NavLink to="/project/game" offset={-150} duration={500}>
              <FormattedMessage
                id='games'
                defaultMessage='games'
              />
            </NavLink> */}
          </nav>
        </section>

        <section className="projects__grid paginas-web">
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal17(!estadoModal17)}>
              <img src={proyectsImg(`./proyecto.jpeg`)} alt="" className="projects__img" />
            </a>
          </div>
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal14(!estadoModal14)}>
              <img src={proyectsImg(`./proyecto15.jpeg`)} alt="" className="projects__img" />
            </a>
          </div>
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal15(!estadoModal15)}>
              <img src={proyectsImg(`./proyecto06.png`)} alt="" className="projects__img" />
            </a>
          </div>
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal16(!estadoModal16)}>
              <img src={proyectsImg(`./proyecto08.png`)} className="projects__img" />
            </a>
          </div>
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal13(!estadoModal13)}>
              <img src={proyectsImg(`./proyecto9.jpeg`)} alt="" className="projects__img" />
            </a>
          </div>
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal12(!estadoModal12)}>
              <img src={proyectsImg(`./proyecto10.jpeg`)} alt="" className="projects__img" />
            </a>
          </div>
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal11(!estadoModal11)}>
              <img src={proyectsImg(`./proyecto8.jpeg`)} alt="" className="projects__img" />
            </a>
          </div>
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal10(!estadoModal10)}>
              <img src={proyectsImg(`./proyecto4.jpeg`)} alt="" className="projects__img" />
            </a>
          </div>
          <div className="projects__item">
            <a onClick={() => cambiarEstadoModal9(!estadoModal9)}>
              <img src={proyectsImg(`./proyecto01.png`)} alt="" className="projects__img" />
            </a>
          </div>
        </section>
      </main>

      <Modal
        estado={estadoModal17}
        cambiarEstado={cambiarEstadoModal17}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto16.jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto16.jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto20 (3).jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto20 (3).jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto12 (1).jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto12 (1).jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto11 (2).jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto11 (2).jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto5 (1).jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto5 (1).jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto3 (1).jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto3 (1).jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto7.jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto7.jpeg`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-17-p1'
                  defaultMessage='Un site web des recette de cake et de pâtisserie,Mommy Cake pour Des recettes testées, comme maman les fait'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-17-p2'
                  defaultMessage='Chez Mommy Cake, chaque recette raconte une histoire.
Des recettes testées avec patience, corrigées avec soin, jusqu’à obtenir le goût parfait,c’est l’odeur du cake qui sort du four, le goût de l’enfance, et le plaisir de partager.

Si votre maman devait essayer une recette, ce serait celle-ci.
Parce qu’ici, on cuisine avec le cœur, pas avec la complication.'
                />
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt=""/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        estado={estadoModal14}
        cambiarEstado={cambiarEstadoModal14}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto009.png`)} alt="" className={activeImage === proyectsImg(`./proyecto009.png`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto008.png`)} alt="" className={activeImage === proyectsImg(`./proyecto008.png`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto006.png`)} alt="" className={activeImage === proyectsImg(`./proyecto006.png`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-14-p1'
                  defaultMessage='Un accompagnement personnalisé, pratique et orienté résultats.'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-14-p2'
                  defaultMessage='
Ce site de coaching accompagne les candidats avec des méthodes simples, concrètes et efficaces pour réussir chaque étape du recrutement.

Parce que chaque candidat mérite une vraie chanceFocused on showing the client the value, experience and professionalism of the lawyers they can hire, choosing the category of their specific case.'
                />
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt=""/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        estado={estadoModal15}
        cambiarEstado={cambiarEstadoModal15}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto03.png`)} alt="" className={activeImage === proyectsImg(`./proyecto03.png`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto004.png`)} alt="" className={activeImage === proyectsImg(`./proyecto004.png`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-15-p1'
                  defaultMessage='Ce site de voyage vous accompagne dans la découverte des plus belles destinations du monde.'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-15-p2'
                  defaultMessage='Ce site s’adresse à tous les passionnés de voyage, débutants ou expérimentés.
Il propose des destinations, des guides pratiques et des conseils pour voyager sereinement.'
                />
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        estado={estadoModal16}
        cambiarEstado={cambiarEstadoModal16}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto002.png`)} alt="" className={activeImage === proyectsImg(`./proyecto002.png`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-16-p1'
                  defaultMessage='Plongez dans l’univers DJ et vibrez au son des meilleurs mixes'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-16-p2'
                  defaultMessage='Ce site est dédié à l’univers de la musique DJ.
Il met en avant des mixes exclusifs, des sons tendances et des performances uniques pour les amateurs de musique électronique et urbaine.

Un espace pour découvrir, écouter et vibrer au rythme des meilleurs beats'
                />  
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                 
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        estado={estadoModal13}
        cambiarEstado={cambiarEstadoModal13}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto9.jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto9.jpeg`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-13-p1'
                  defaultMessage='Formulaire de paiement pour votre boutique en ligne'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-13-p2'
                  defaultMessage='Un formulaire de paiement sécurisé, simple à utiliser et conçu pour une finalisation rapide des commandes.'
                />
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        estado={estadoModal12}
        cambiarEstado={cambiarEstadoModal12}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto10.jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto10.jpeg`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-12-p1'
                  defaultMessage='Recherche immobilière'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-12-p2'
                  defaultMessage='Il propose une large sélection de maisons, appartements, terrains et locaux professionnels.

Grâce à des outils de recherche avancés, les utilisateurs peuvent filtrer les annonces par localisation, prix, type de bien et caractéristiques.'
                />
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        estado={estadoModal11}
        cambiarEstado={cambiarEstadoModal11}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto00.png`)} alt="" className={activeImage === proyectsImg(`./proyecto00.png`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-11-p1'
                  defaultMessage='Elle vous aide à planifier vos activités, suivre votre progression et rester concentré sur vos priorités.'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-11-p2'
                  defaultMessage='Une solution pratique pour mieux gérer votre temps et augmenter votre productivité.'
                />
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        estado={estadoModal10}
        cambiarEstado={cambiarEstadoModal10}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto13 (1).jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto13 (1).jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto15.jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto15.jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto14.jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto14.jpeg`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto6 (2).jpeg`)} alt="" className={activeImage === proyectsImg(`./proyecto6 (2).jpeg`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-10-p1'
                  defaultMessage='Une interface simple, des filtres efficaces et une recherche rapide pour une expérience emploi fluide et accessible.'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-10-p2'
                  defaultMessage='Next Job Maroc permet aux recruteurs de publier leurs offres et de trouver rapidement des profils qualifiés.
Elle met en relation les candidats et les recruteurs à travers des offres d’emploi fiables et actualisées.

Le site accompagne les chercheurs d’emploi à chaque étape de leur parcours professionnel.'
                />
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        estado={estadoModal9}
        cambiarEstado={cambiarEstadoModal9}
      >
        <div className="content-modal">
          <div className="pw-content">
            <div className="eins-modal-preview cards-images cards-images--small" onClick={handleThumbClick}>
              <img src={proyectsImg(`./proyecto01.png`)} alt="" className={activeImage === proyectsImg(`./proyecto01.png`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto02.png`)} alt="" className={activeImage === proyectsImg(`./proyecto02.png`) ? 'is-active' : ''} />
              <img src={proyectsImg(`./proyecto09.png`)} alt="" className={activeImage === proyectsImg(`./proyecto09.png`) ? 'is-active' : ''} />
            </div>
            <div className="eins-modal-text">
              <p>
                <FormattedMessage
                  id='projects-info-9-p1'
                  defaultMessage='Une bibliothèque moderne pour gérer les livres, les adhérents et les prêts, sur place et en ligne.'
                />
              </p>
              <p>
                <FormattedMessage
                  id='projects-info-9-p2'
                  defaultMessage='Ce site de bibliothèque permet la gestion des livres, des adhérents et des prêts de manière simple et organisée.
Il offre également un accès à des livres en ligne pour faciliter la lecture à distance.'
                />
              </p>
              <div className="eins-modal-text-2">
                <span>Link:</span> <a href="" target="_blank"></a>
              </div>
              <div className="eins-modal-text-3">
                <span>
                  <FormattedMessage
                    id='projects-tec'
                    defaultMessage='Used technology:'
                  />
                </span>
                <div className="eins-modal-tec">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="" />
                  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" alt="" />
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

    

    

      {activeImage && (
        <div className="image-lightbox" onClick={closeActiveImage}>
          <div className="image-lightbox__frame" onClick={(event) => event.stopPropagation()}>
            <img src={activeImage} alt="" />
          </div>
        </div>
      )}

      <ScrollToTop />

      <Footer />
    </div>
  )
}
export default Project;
