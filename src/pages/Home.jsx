import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar.jsx";
import "./Home.scss";

function HomePage({ pageInert, setPageInert }) {
  useEffect(() => {
    setPageInert(false);
  }, []);

  // GALLERY 
  const [rangeImagesLarge, setRangeImagesLarge] = useState([
    {
      src: "src/assets/photos/large-screen/gallery-1.webp",
      alt: "The interior of the container on Range 1. There are tables and signs around the container, and a tree is visible at the center of the image.",
      head: "Range 1",
      text: ["Range 1 is our most decorated range, with storage containers, tables and seating. The firing point is 25m from the targets, and there is enough space to accomodate 10 shooters at the same time.", "Range 1 is used privately by the APSC group and is currently not available to the public or other training groups."],
    },
    {
      src: "src/assets/photos/large-screen/gallery-2.webp",
      alt: "A long open-aired range with 5 visible tables for shooters to stand.",
      head: "Range 2",
      text: ["Range 2 is our longest range, with a distance of 100m. It is split into 2 sections, each with 5 tables to accomodate simultanious shooters.", "It is also known as our Rifle Range since it is primarily used for rifle training, though other types of weapons can be used on it as well."],
    },
    {
      src: "src/assets/photos/large-screen/gallery-3.webp",
      alt: "A shorter range with two orange bins to use as tables. The images is framed by two trees.",
      head: "Range 3",
      text: ["Range 3 is a nice open space with some trees for shade. The firing point, which is marked by the orange bins, is 25m from the targets, and the space can allow 10 shooters to be active at the same time.", "The setup and distance is ideal for the use of weapons such as pistol, shot-gun, etc."],
    },
    {
      src: "src/assets/photos/large-screen/gallery-4.webp",
      alt: "A long and narrow range with a single table and 5 posts for targets visible in the distance.",
      head: "Range 4",
      text: ["Range 4 is a narrow range that is 50m long. There is one table on the range, but there is enough space to accomodate 5 shooters simultaniously.", "The enclosed space and distance makes the range good for long-range shooting practice, and ideal for .22."],
    },
    {
      src: "src/assets/photos/large-screen/gallery-5.webp",
      alt: "A wider range with 9 posts for targets visible behind 3 orange bins. The background of the image is covered by a mountain.",
      head: "Range 5",
      text: ["Range 5 has the most open space of the ranges, with no structures or trees. The firing points, marked by the orange bins, are 25m from the targets, and 10 shooters can be active at the same time.", "Due to its large open area, it is ideal for drive-by shooting and tactical training."],
    },
    {
      src: "src/assets/photos/large-screen/gallery-6.webp",
      alt: "A wide range with 10 posts for targets. The section has some shelter to protect from the sun, and there is an additional sheltered section with seating for bigger groups.",
      head: "Range 6",
      text: ["Range 6 has a sheltered seating area for shooters who are not actively shooting, and a shelter by the firing point to protect from the heat.", "The range is 25m long and can accomodate 10 shooters simultaniously. It is ideal for standard weapons like pistol, rifle, shotgun, etc."],
    },
    {
      src: "src/assets/photos/large-screen/gallery-7.webp",
      alt: "A longer range with a single table. There is a large tree providing shelter next to the table.",
      head: "Range 7",
      text: ["Range 7 is not yet NRCS accredited, though the process has been started.", "We hope to transform the range into a fixed tactical range in the future for those who do not have their own tactical training setup."],
    },
    {
      src: "src/assets/photos/large-screen/gallery-8.webp",
      alt: "A dried up river bed with trees and foliage.",
      head: "River Range",
      text: ["The River Range was developed in a long stretch of dried-up river. There are lots of trees and folliage, making it ideal for tactical training with obscured targets.", "Due to the risk of tactical training, it is currently only available to training groups."],
    },
  ]);
  const [rangeImagesMediumLarge, setRangeImagesMediumLarge] = useState([
    {
      src: "src/assets/photos/medium-large-screen/gallery-1.webp"
    },
    {
      src: "src/assets/photos/medium-large-screen/gallery-2.webp"
    },
    {
      src: "src/assets/photos/medium-large-screen/gallery-3.webp"
    },
    {
      src: "src/assets/photos/medium-large-screen/gallery-4.webp"
    },
    {
      src: "src/assets/photos/medium-large-screen/gallery-5.webp"
    },
    {
      src: "src/assets/photos/medium-large-screen/gallery-6.webp"
    },
    {
      src: "src/assets/photos/medium-large-screen/gallery-7.webp"
    },
    {
      src: "src/assets/photos/medium-large-screen/gallery-8.webp"
    },
  ]);
  const [rangeImagesMediumSmall, setRangeImagesMediumSmall] = useState([
    {
      src: "src/assets/photos/medium-small-screen/gallery-1.webp"
    },
    {
      src: "src/assets/photos/medium-small-screen/gallery-2.webp"
    },
    {
      src: "src/assets/photos/medium-small-screen/gallery-3.webp"
    },
    {
      src: "src/assets/photos/medium-small-screen/gallery-4.webp"
    },
    {
      src: "src/assets/photos/medium-small-screen/gallery-5.webp"
    },
    {
      src: "src/assets/photos/medium-small-screen/gallery-6.webp"
    },
    {
      src: "src/assets/photos/medium-small-screen/gallery-7.webp"
    },
    {
      src: "src/assets/photos/medium-small-screen/gallery-8.webp"
    },
  ]);
  const [rangeImagesSmall, setRangeImagesSmall] = useState([
    {
      src: "src/assets/photos/small-screen/gallery-1.webp"
    },
    {
      src: "src/assets/photos/small-screen/gallery-2.webp"
    },
    {
      src: "src/assets/photos/small-screen/gallery-3.webp"
    },
    {
      src: "src/assets/photos/small-screen/gallery-4.webp"
    },
    {
      src: "src/assets/photos/small-screen/gallery-5.webp"
    },
    {
      src: "src/assets/photos/small-screen/gallery-6.webp"
    },
    {
      src: "src/assets/photos/small-screen/gallery-7.webp"
    },
    {
      src: "src/assets/photos/small-screen/gallery-8.webp"
    },
  ]);
  const [rangeImagesFallback, setRangeImagesFallback] = useState([
    {
      src: "src/assets/photos/fallback/gallery-1.png"
    },
    {
      src: "src/assets/photos/fallback/gallery-2.png"
    },
    {
      src: "src/assets/photos/fallback/gallery-3.png"
    },
    {
      src: "src/assets/photos/fallback/gallery-4.png"
    },
    {
      src: "src/assets/photos/fallback/gallery-5.png"
    },
    {
      src: "src/assets/photos/fallback/gallery-6.png"
    },
    {
      src: "src/assets/photos/fallback/gallery-7.png"
    },
    {
      src: "src/assets/photos/fallback/gallery-8.png"
    },
  ]);

  const [galleryIndex, setGalleryIndex] = useState(0);

  const nextImage = () => {
    if (galleryIndex < 7) {
      const temp = galleryIndex + 1;
      setGalleryIndex(temp);
    } else {
      const temp = 0;
      setGalleryIndex(temp);
    }
  };

  const prevImage = () => {
    if (galleryIndex > 0) {
      const temp = galleryIndex - 1;
      setGalleryIndex(temp);
    } else {
      const temp = 7;
      setGalleryIndex(temp);
    }
  };


  // FAQ ACCORDION TOGGLE

  const [accordionStates, setAccordionStates] = useState([true, false, false, false, false, false, false, false, false, false]);

  const toggleAccordion = (id) => {
    if (accordionStates[id]) {
      const tempArray = [false, false, false, false, false, false, false, false, false, false];

      setAccordionStates(tempArray);
    } else {
      const tempArray = [false, false, false, false, false, false, false, false, false, false];
      tempArray[id] = true;

      setAccordionStates(tempArray);
    }
  };


  // DIALOG
  const dialogRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  // Toggle modal state
  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen) {
      if (dialog && !dialog.open) {
        dialog.showModal();
        setPageInert(true);
      }
    } else {
      dialog.close();
      setPageInert(false);
    }

    return () => {
      dialog.close();
      setPageInert(false);

    };
  }, [isOpen]);


  // Close events
  useEffect(() => {
    const dialog = dialogRef.current;

    /** function that runs when we intercept a close event */
    function handleClose(event) {

      event.preventDefault();
      event.stopPropagation();

      setIsOpen(false);


    }

    /** function that runs when the user presses the Escape key when the Modal is open */
    function closeOnEscape(event) {
      if (event.code === "Escape") {
        handleClose(event);
      }
    }

    // we add a keydown event listener to intercept the Escape key press
    dialog.addEventListener("keydown", closeOnEscape);

    // our clean up function removes the event listeners to prevent memory leaks
    return () => {
      dialog.removeEventListener("keydown", closeOnEscape);
    };
  }, [setIsOpen]);

  return (
    <>
      <main className={pageInert ? "home-main inert" : "home-main"}>
        <section className="pricing mainSection" aria-labelledby="home-welcome">
          <Navbar setPageInert={setPageInert} />

          <div className="pricing__top clamped" inert={pageInert}>
            <div className="pricing__text">
              <h2 className="funky" id="home-welcome">
                Welcome to <br /> Assegai Shooting Range
              </h2>
              <p>This family-run shooting range has been operating since 2008. We have 7 open-air ranges available for both training purposes and personal shooting, ranging between 25m and 100m. </p>
            </div>

            <div className="pricing__image-container">
              <picture className="pricing__image">
                {/*  <500   */}
                {/* <source media="(max-width: 31.25rem)" srcSet="src/assets/photos/large-screen/welcome-1.webp" /> */}
                {/*  > 500  */}
                {/* <source media="(max-width: 50rem)" srcSet="src/assets/photos/large-screen/welcome-1.webp" /> */}
                {/*  > 800  */}
                <source media="(max-width: 75rem)" srcSet="src/assets/photos/medium-large-screen/welcome-1.webp" />
                {/* >1200 */}
                <source media="(min-width: 75.0625rem)" srcSet="src/assets/photos/large-screen/welcome-1.webp" />
                {/*  Fallback Image  */}
                <img decoding="async" src="src/assets/photos/fallback/welcome-1.png" alt="A rustic trailer beneath trees in front of the office." aria-hidden="true" />
              </picture>
            </div>

          </div>

          <div className="pricing__bottom" inert={pageInert}>
            {/* TIME */}
            <div className="card">
              <div className="card__top">
                <h3>Open Most Days</h3>
                <img className="icon" alt="" aria-hidden="true" src="src/assets/photos/svgs/pricing-calender.svg" />
              </div>
              <div className="card__bottom">
                <p>Open Monday to Saturday from 8am to 4pm.</p>
                <p>Closed on Christian Holidays.</p>
              </div>
            </div>

            {/* PRICE */}
            <div className="card">
              <div className="card__top">
                <h3>Only R150 per person</h3>
                <img className="icon icon--larger" alt="" aria-hidden="true" src="src/assets/photos/svgs/pricing-price.svg" />
              </div>
              <div className="card__bottom">
                <p>Shoot for an entire day for only R150 per person.</p>
                <p>Children under 18 shoot for free.</p>
              </div>
            </div>

            {/* CARTONS */}
            <div className="card">
              <div className="card__top">
                <h3>Targets available</h3>
                <img className="icon icon--larger" alt="" aria-hidden="true" src="src/assets/photos/svgs/pricing-target.svg" />
              </div>
              <div className="card__bottom">
                <p>Targets and cartons can be purchased at the office for R15 and R11 respectively. </p>
              </div>
            </div>

            {/* WEAPONS */}
            <div className="card">
              <div className="card__top">
                <h3>Bring your own weapons</h3>
                <img className="icon" alt="" aria-hidden="true" src="src/assets/photos/svgs/pricing-weapons.svg" />
              </div>
              <div className="card__bottom">
                <p>Weapons and ammunition are not provided by us.</p>
                <p>Please bring your own gear or sign up to a training group.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="gallery mainSection" inert={pageInert} aria-labelledby="home-gallery">
          <div className="gallery__top clamped">
            <h2 className="red-heading" id="home-gallery">GALLERY</h2>
            <p className="large-heading">Take a look at the ranges</p>
          </div>
          <div className="gallery__middle clamped">
            <picture className="image-container">

              {/*  <500   */}
              <source media="(max-width: 31.25rem)" srcSet={rangeImagesSmall[galleryIndex].src} />
              {/*  > 500  */}
              <source media="(max-width: 50rem)" srcSet={rangeImagesMediumSmall[galleryIndex].src} />
              {/*  > 800  */}
              <source media="(max-width: 75rem)" srcSet={rangeImagesMediumLarge[galleryIndex].src} />
              {/* >1200 */}
              <source media="(min-width: 75.0625rem)" srcSet={rangeImagesLarge[galleryIndex].src} />
              {/*  Fallback Image  */}
              <img decoding="async" loading="lazy" src={rangeImagesFallback[galleryIndex].src} alt={rangeImagesLarge[galleryIndex].alt} />
            </picture>

            <div className="image-details">
              <div className="image-text">
                <h3 className="image-title">{rangeImagesLarge[galleryIndex].head}</h3>
                <div className="image-text-container">
                  {rangeImagesLarge[galleryIndex]["text"].map((info, i) => (
                    <p className="image-description" key={"description-" + i}>{info}</p>
                  ))}
                </div>
              </div>
              <div className="gallery__buttons">
                <button className="gallery__button gallery__button--ghost" onClick={prevImage}>
                  Previous
                </button>
                <button className="gallery__button" onClick={nextImage}>
                  Next
                </button>
              </div>
            </div>
          </div>
          <div className="gallery__bottom clamped">
            <p className="gallery__bottom-text gallery__bottom-text--decorative">Want to see more of the range?</p>
            <p className="gallery__bottom-text">
              Take a look at our <Link to="/Location">Range Guide</Link>!
            </p>
          </div>
        </section>

        {/* Contact Us */}
        <section className="contact mainSection" inert={pageInert} aria-labelledby="home-contact">
          <div className="contact__container clamped-wider">
            <div className="contact__intro">
              <h2 className="red-heading" id="home-contact">CONTACT US</h2>
              <p className="large-heading">Ready to get started?</p>
              <p className="large-heading">Book a session today!</p>
            </div>

            <div className="contact__details">
              {/* Tel */}
              <div className="contact__card">
                <div className="contact__image-container">
                  <img loading="lazy" src="src/assets/photos/svgs/contact-phone.svg" alt="" aria-label="Cellphone" />
                </div>
                <p>
                  <a href="tel:+27695810030">(+27)69 581 0030</a>
                </p>
              </div>

              {/* Mail */}
              <div className="contact__card">
                <div className="contact__image-container">
                  <img loading="lazy" src="src/assets/photos/svgs/contact-mail.svg" alt="" aria-label="Mail" />
                </div>
                <p>
                  <a href="mailto:assegaishootingrange@gmail.com">assegaishootingrange@gmail.com</a>
                </p>
              </div>

              {/* Location */}
              <div className="contact__card">
                <div className="contact__image-container">
                  <img loading="lazy" src="src/assets/photos/svgs/contact-location.svg" alt="" aria-label="Address" />
                </div>
                <p>
                  <a href="https://maps.app.goo.gl/mheG3HnStRzCzQTG9" target="_blank">
                    Plot 94 Rietvlei Rd, Rustenburg, 0300
                  </a>
                </p>
              </div>
            </div>

            <div className="contact__rules">
              <p>New to the range?</p>
              <p>
                Check out our <Link to="/Rules">rules</Link>
              </p>
            </div>

          </div>

          <div className="contact__background"></div>
        </section>

        {/* Trainers */}
        <section className="trainers mainSection" inert={pageInert} aria-labelledby="home-trainers">
          <img className="trainers__image--branch" src="src/assets/photos/svgs/trainers-branch.svg" alt="" loading="lazy" aria-hidden="true" />
          <div className="trainers__container clamped">
            <div className="trainers__header ">
              <div className="trainers__title">
                <h2 className="red-heading" id="home-trainers">TRAINERS</h2>
                <p className="large-heading headerText">Meet Some of Our Partnered Trainers</p>
                <p>We are honoured to have offered ourselves as a training facility for a wide variety of profesional training groups over the years. These trainers have had a strong hand in shaping the Assegai Shooting Range into what it is today. </p>
              </div>

              <button className="trainers__btn" onClick={() => setIsOpen(true)}>See Trainer Details</button>

              <picture className="trainers__image">
                {/*  <500   */}
                <source media="(max-width: 31.25rem)" srcSet="src/assets/photos/large-screen/trainers-trees.webp" />
                {/*  > 500  */}
                <source media="(max-width: 50rem)" srcSet="src/assets/photos/large-screen/trainers-trees.webp" />
                {/*  > 800  */}
                <source media="(max-width: 75rem)" srcSet="src/assets/photos/large-screen/trainers-trees.webp" />
                {/* >1200 */}
                <source media="(min-width: 75.0625rem)" srcSet="src/assets/photos/large-screen/trainers-trees.webp" />
                {/*  Fallback Image  */}
                <img decoding="async" loading="lazy" src="src/assets/photos/fallback/trainers-trees.png" alt="Trees on Range 1 with cement-filled tires between them for seating. The container on Range 1 is visible in the background." aria-hidden="true" />
              </picture>
            </div>

            <div className="trainers__body ">
              <div className="trainers__logoContainer">
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-kmp.png" alt="KMP Training and Security" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-platinum-shooters.png" alt="Platinum Shooters" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-golden-cat.png" alt="Golden Cat Safety and Security Academy" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-kukama.png" alt="Kukama Security Services" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-g4s.png" alt="G4S" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-bambanani.png" alt="Bambanani Security and Projects" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-g627.png" alt="G627 Tactical Group Training Academy" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-outdoor-adventure-center.png" alt="Outdoor Adventure Centre" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-pase.png" alt="Pase ATC" loading="lazy" />
                </div>
                <div className="trainers__logo">
                  <img src="src/assets/photos/fallback/trainers-bullzeye.png" alt="Bullzeye Training Academy" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <dialog className={isOpen ? 'modal dismiss' : "hidden"} ref={dialogRef} aria-hidden={!isOpen} inert={!isOpen}
          onClick={(event) => {
            if (event.target.classList.contains("dismiss")) {
              setIsOpen(false);
            }
          }
          }>
          <div className='modal__container'>
            <div className="modal__head">
              <h2 className="large-heading">Trainer Info</h2>
              <button onClick={() => setIsOpen(false)} className='modal__close-btn dismiss'>
                <p className='sr-only'>Close</p>
                <img src="src/assets/photos/svgs/menu-close-1.svg" alt="" />
              </button>
            </div>


            <ul className="modal__content">
              <li><span className="modal__name">KMP Training & Security: </span><a href="tel:+27735387035">073 538 7035</a></li>
              <li><span className="modal__name">Platinum Shooter's: </span><a href="tel:+27716130845">071 613 0845</a></li>
              <li><span className="modal__name">Golden Cat: </span><a href="tel:+27710920063">071 092 0063</a></li>
              <li><span className="modal__name">Kukama Security Services: </span><a href="tel:+27716130845">071 613 0845</a></li>
              <li><span className="modal__name">G4S: </span><a href="tel:+27636920786">063 692 0786</a></li>
              <li><span className="modal__name">Bambanani Security & Projects: </span><a href="tel:+27718040140">071 804 0140</a></li>
              <li><span className="modal__name">G627 Tactical Group: </span><a href="tel:+27712904187">071 290 4187</a></li>
              <li><span className="modal__name">Outdoor Adventure Centre: </span><a href="tel:+27824546496">082 454 6496</a></li>
              <li><span className="modal__name">Pase ATC: </span><a href="tel:+27837099727">083 709 9727</a></li>
              <li><span className="modal__name">Bullzeye Training Academy: </span><a href="tel:+27825543445">082 554 3445</a></li>
            </ul>


          </div>
        </dialog>

        {/* FAQ */}
        <section className="faq mainSection" inert={pageInert} aria-labelledby="home-faq">
          <div className="faq__container clamped">
            <div className="faq__right">
              <div className="faq__head">
                <h2 className="red-heading">FAQ</h2>
                <p className="large-heading" id="home-faq">Frequently Asked Questions</p>
              </div>

              {/* 5 of the 9 questions */}
              <div className="faq__content">
                {/* Turn off at the right road */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-1"
                      aria-expanded={accordionStates[0]}
                      aria-controls="accordion-panel-1"
                      onClick={() => {
                        toggleAccordion(0);
                      }}
                    >
                      <span className="button__text">I'm getting lost on my way to the range, where should I turn off?</span>
                      <img src={accordionStates[0] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-1" aria-labelledby="accordion-header-1" aria-hidden={!accordionStates[0]} hidden={!accordionStates[0]}>
                    Google Maps shows an enterance that is not available to the public. You should take the Phokeng / Sun City slipway (road 169) from the N4. You can take a look at our <Link to="/Location">Range Guide</Link> to see images of what you can expect the correct turn off to look like.
                  </div>
                </div>

                {/* Stop at the offices */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-2"
                      aria-expanded={accordionStates[1]}
                      aria-controls="accordion-panel-2"
                      onClick={() => {
                        toggleAccordion(1);
                      }}
                    >
                      <span className="button__text">Can I just head down to the range when I arrive?</span>
                      <img src={accordionStates[1] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-2" aria-labelledby="accordion-header-2" aria-hidden={!accordionStates[1]} hidden={!accordionStates[1]}>
                    All visitors to the range need to stop at the office before heading down to the range to sign their indemnity forms and the range registers. The office will be identifiable as the white trailer in front of one of the residential properties after entering the plot. An image of the office can be seen in our <Link to="/Location">Range Guide</Link>.
                  </div>
                </div>

                {/* Payment options */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-3"
                      aria-expanded={accordionStates[2]}
                      aria-controls="accordion-panel-3"
                      onClick={() => {
                        toggleAccordion(2);
                      }}
                    >
                      <span className="button__text">How and when do I pay?</span>
                      <img src={accordionStates[2] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-3" aria-labelledby="accordion-header-3" aria-hidden={!accordionStates[2]} hidden={!accordionStates[2]}>
                    Payment can be made before or after the shooting session is complete. EFT is preferable, however accomidations can be made for cash payment if necessary. EFT details can be obtained on site.
                  </div>
                </div>

                {/* MOUs for training groups */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-4"
                      aria-expanded={accordionStates[3]}
                      aria-controls="accordion-panel-4"
                      onClick={() => {
                        toggleAccordion(3);
                      }}
                    >
                      <span className="button__text">I want to bring a training group to the range, can you provide an MOU?</span>
                      <img src={accordionStates[3] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-4" aria-labelledby="accordion-header-4" aria-hidden={!accordionStates[3]} hidden={!accordionStates[3]}>
                    Requests for MOU's can be sent to the same contact details used for booking, and will be processed as soon as possible at no cost.
                  </div>
                </div>

                {/* Accreditation */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-5"
                      aria-expanded={accordionStates[4]}
                      aria-controls="accordion-panel-5"
                      onClick={() => {
                        toggleAccordion(4);
                      }}
                    >
                      <span className="button__text">Is the range accredited?</span>
                      <img src={accordionStates[4] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-5" aria-labelledby="accordion-header-5" aria-hidden={!accordionStates[4]} hidden={!accordionStates[4]}>
                    The Assegai Shooting Range is SAPS and NRCS accredited.
                  </div>
                </div>
              </div>
            </div>

            {/* Assegai image */}
            <img className="faq__assegai" src="src/assets/photos/svgs/faq-assegai.svg" alt="" aria-hidden="true" loading="lazy" />

            <div className="faq__left">
              {/* 4 of the 9 questions */}
              <div className="faq__content">
                {/* Weapon and ammunition */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-6"
                      aria-expanded={accordionStates[5]}
                      aria-controls="accordion-panel-6"
                      onClick={() => {
                        toggleAccordion(5);
                      }}
                    >
                      <span className="button__text">I don't have my own weapons and / or ammunition. Can you provide them?</span>
                      <img src={accordionStates[5] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-6" aria-labelledby="accordion-header-6" aria-hidden={!accordionStates[5]} hidden={!accordionStates[5]}>
                    We do not have any weapons or ammunition for sale or hire on site. If you are in need of either, we ask that you contact a supplier or join a training group that can provide the necessary equipment.
                  </div>
                </div>

                {/* Children */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-7"
                      aria-expanded={accordionStates[6]}
                      aria-controls="accordion-panel-7"
                      onClick={() => {
                        toggleAccordion(6);
                      }}
                    >
                      <span className="button__text">Are children allowed on the range?</span>
                      <img src={accordionStates[6] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-7" aria-labelledby="accordion-header-7" aria-hidden={!accordionStates[6]} hidden={!accordionStates[6]}>
                    Yes, children are welcome at the range, and children under 18 do not need to pay. We ask you to take responsibility for the behaviour and safety of any minors in your care, please ensure that they wear the necessary protective gear and that they do not damage the range.
                  </div>
                </div>

                {/* Range Details */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-8"
                      aria-expanded={accordionStates[7]}
                      aria-controls="accordion-panel-8"
                      onClick={() => {
                        toggleAccordion(7);
                      }}
                    >
                      <span className="button__text">What types of ranges do you offer? Are there any weapons that are not allowed to be used on the range?</span>
                      <img src={accordionStates[7] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-8" aria-labelledby="accordion-header-8" aria-hidden={!accordionStates[7]} hidden={!accordionStates[7]}>
                    The ranges span 25m, 50m, and 100m. For more information on the individual ranges, please take a look at our Gallery. All ranges are rifle accredited, so any weapons that fall under the rifle category are welcome. Fully automatic weapons, black powder weaponry, and 50 caliber or higher are not allowed on the range. <br /> Please also note that only shotguns are to be used on steel plates.
                  </div>
                </div>

                {/* Amenities */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-9"
                      aria-expanded={accordionStates[8]}
                      aria-controls="accordion-panel-9"
                      onClick={() => {
                        toggleAccordion(8);
                      }}
                    >
                      <span className="button__text">What amenities are available on the range?</span>
                      <img src={accordionStates[8] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-9" aria-labelledby="accordion-header-9" aria-hidden={!accordionStates[8]} hidden={!accordionStates[8]}>
                    Bathrooms are available on the range, and cold drinks and selected snacks can be purchased at the office if desired.
                  </div>
                </div>

                {/* Fesivities */}
                <div className="faq__question-container">
                  <h3>
                    <button
                      className="accordion__header"
                      id="accordion-header-10"
                      aria-expanded={accordionStates[9]}
                      aria-controls="accordion-panel-10"
                      onClick={() => {
                        toggleAccordion(9);
                      }}
                    >
                      <span className="button__text">Are you open over the December festive season?</span>
                      <img src={accordionStates[9] ? "src/assets/photos/svgs/faq-minus.svg" : "src/assets/photos/svgs/faq-plus.svg"} alt="" />
                    </button>
                  </h3>
                  <div className="accordion__panel" id="accordion-panel-10" aria-labelledby="accordion-header-10" aria-hidden={!accordionStates[9]} hidden={!accordionStates[9]}>
                    The range closes on 15 December 2026 and will reopen 4 January 2027.
                  </div>
                </div>
              </div>

              <picture className="faq__image">
                {/*  <500   */}
                <source media="(max-width: 31.25rem)" srcSet="src/assets/photos/small-screen/faq-1.webp" />
                {/*  > 500  */}
                <source media="(max-width: 50rem)" srcSet="src/assets/photos/medium-small-screen/faq-1.webp" />
                {/*  > 800  */}
                <source media="(max-width: 75rem)" srcSet="src/assets/photos/medium-large-screen/faq-1.webp" />
                {/* >1200 */}
                <source media="(min-width: 75.0625rem)" srcSet="src/assets/photos/large-screen/faq-1.webp" />
                {/*  Fallback Image  */}
                <img decoding="async" loading="lazy" src="src/assets/photos/fallback/faq-1.png" alt="A braai area on range 7 with cement-filled tires as seating." aria-hidden="true" />
              </picture>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default HomePage;
