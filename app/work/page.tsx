
"use client";

type Project = {
  name: string;
  image: string;
  preview: string;
  video: string;
  website: string;
};

const projects: Project[] = [
  {
    name: "Infinite Salon",
    image: "/images/portfolio/infinite-salon.jpg",
    preview: "/images/portfolio/infinite-salon-preview.jpg",
    video: "/videos/portfolio/infinite-salon.mp4",
    website: "https://infinitisalon.in/",
  },
  {
    name: "Rashi Dental",
    image: "/images/portfolio/rashi-dental.jpg",
    preview: "/images/portfolio/rashi-dental-preview.jpg",
    video: "/videos/portfolio/rashi-dental.mp4",
    website: "https://rashidental.in/",
  },
  {
    name: "Dr. Reddy's RootCare",
    image: "/images/portfolio/rootcare.jpg",
    preview: "/images/portfolio/rootcare-preview.jpg",
    video: "/videos/portfolio/rootcare.mp4",
    website: "https://drreddysrootcare.com/",
  },
  {
    name: "Shriram Realestates",
    image: "/images/portfolio/shriram.jpg",
    preview: "/images/portfolio/shriram-preview.jpg",
    video: "/videos/portfolio/shriram.mp4",
    website: "https://shreeramrealestate.com/",
  },
];

const whatsappLink =
  "https://wa.me/918435284659?text=Hi%20CG29Solutions%2C%20I%20want%20a%20website%20for%20my%20business.";

export default function WorkPage() {
  return (
    <main className="work-page">

      {/* NAVIGATION */}

      <nav className="work-nav">
        <a href="/" className="back-home">
          <span>←</span>
          BACK TO HOME
        </a>
      </nav>

      {/* HERO */}

      <section className="work-hero">
        <h1>
          OUR <span>WORK.</span>
        </h1>

        <p>
          WEBSITES COOKED BY US.
        </p>
      </section>

      {/* PROJECTS */}

      <section className="projects-section">
        <div className="projects-grid">

          {projects.map((project) => (
            <article className="project-card" key={project.name}>

              {/* IMAGE AREA */}

              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.name} project`}
                  loading="lazy"
                />
              </div>

              {/* PROJECT NAME */}

              <div className="project-title">
                <h2>{project.name}</h2>
                <span className="project-dot" />
              </div>

              {/* WEBSITE VIDEO PREVIEW */}

              <div className="browser-frame">

                <div className="browser-top">
                  <div className="browser-dots">
                    <i />
                    <i />
                    <i />
                  </div>

                  <span>
                    {project.website
                      .replace("https://", "")
                      .replace(/\/$/, "")}
                  </span>
                </div>

                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="preview-area"
                  aria-label={`Visit ${project.name}`}
                >
                  <img
                    className="preview-image"
                    src={project.preview}
                    alt={`${project.name} website screenshot`}
                  />

                  <video
                    className="preview-video"
                    src={project.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </a>

              </div>

              {/* VISIT WEBSITE */}

              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="visit-link"
              >
                VISIT WEBSITE
                <span>↗</span>
              </a>

            </article>
          ))}

          {/* GET YOUR WEBSITE */}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="get-website-card"
          >
            <span className="plus-circle">+</span>

            <h2>
              GET YOUR
              <br />
              WEBSITE.
            </h2>

            <span className="get-arrow">↗</span>
          </a>

        </div>
      </section>

      {/* FOOTER */}

      <footer className="work-footer">

        <h2>
          HAVE A PROJECT IN MIND?
        </h2>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-button"
        >
          <svg
            viewBox="0 0 24 24"
            width="21"
            height="21"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.5 0 .1 5.4.1 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6a12 12 0 0 0 5.9 1.5h.1c6.6 0 12-5.4 12-12a11.9 11.9 0 0 0-3.7-8.4ZM12.1 22a10 10 0 0 1-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 1 1 12.1 22Zm5.5-7.4c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-1-2.1-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1-1.1 2.4s1.1 2.8 1.2 3c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.6-.4Z" />
          </svg>

          CLICK TO GET YOUR DEMO
          <span>↗</span>
        </a>

        <div className="footer-bottom">
          <a href="/" className="footer-logo">
            CG29<span>SOLUTIONS</span>
          </a>

          <span>© 2026 CG29SOLUTIONS</span>
        </div>

      </footer>

      {/* CSS */}

      <style jsx global>{`

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #f3efe6;
        }

        .work-page {
          --paper: #f3efe6;
          --ink: #171717;
          --red: #e3262e;

          width: 100%;
          overflow: hidden;
          background: var(--paper);
          color: var(--ink);
          font-family: Arial, Helvetica, sans-serif;
        }

        /* NAV */

        .work-nav {
          width: 100%;
          min-height: 66px;
          padding: 0 6%;
          display: flex;
          align-items: center;
          border-bottom: 1px solid rgba(0,0,0,.12);
        }

        .back-home {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 14px;
          color: var(--ink);
          border: 1px solid rgba(0,0,0,.2);
          text-decoration: none;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1px;
          transition: .3s ease;
        }

        .back-home span {
          color: var(--red);
          font-size: 16px;
        }

        .back-home:hover {
          color: white;
          background: var(--ink);
        }

        /* CENTERED HERO */

        .work-hero {
          width: 100%;
          padding: 85px 20px 75px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .work-hero h1 {
          margin: 0;
          font-size: clamp(65px, 10vw, 118px);
          line-height: .88;
          font-weight: 1000;
          letter-spacing: -.085em;
        }

        .work-hero h1 span {
          color: var(--red);
        }

        .work-hero p {
          margin: 22px 0 0;
          font-size: clamp(13px, 2vw, 18px);
          font-weight: 950;
          letter-spacing: 2px;
        }

        /* PROJECT GRID */

        .projects-section {
          width: 88%;
          max-width: 1250px;
          margin: 0 auto;
          padding: 15px 0 100px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px 20px;
          align-items: stretch;
          perspective: 1200px;
        }

        /* PROJECT CARD */

        .project-card {
          min-width: 0;
          overflow: hidden;
          padding: 9px;
          background: #252423;
          border: 1px solid rgba(255,255,255,.17);
          border-radius: 13px;
          box-shadow:
            0 5px 0 #121212,
            0 13px 25px rgba(0,0,0,.16);
          transition:
            transform .4s ease,
            box-shadow .4s ease;
        }

        .project-card:hover {
          transform: translateY(-6px) rotateX(1deg);
          box-shadow:
            0 7px 0 #121212,
            0 22px 35px rgba(0,0,0,.2);
        }

        /* CARD IMAGE */

        .project-image {
          width: 100%;
          height: 105px;
          overflow: hidden;
          background: #383634;
          border-radius: 7px;
        }

        .project-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .project-card:hover .project-image img {
          transform: scale(1.05);
        }

        /* CARD TITLE */

        .project-title {
          min-height: 43px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 0 3px;
          color: white;
        }

        .project-title h2 {
          margin: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 14px;
          font-weight: 900;
          letter-spacing: -.3px;
        }

        .project-dot {
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--red);
          box-shadow: 0 0 9px rgba(227,38,46,.7);
        }

        /* BROWSER FRAME */

        .browser-frame {
          overflow: hidden;
          padding: 0 7px 7px;
          background: #111;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 8px;
        }

        .browser-top {
          height: 25px;
          display: flex;
          align-items: center;
          gap: 9px;
          overflow: hidden;
        }

        .browser-dots {
          display: flex;
          flex-shrink: 0;
          gap: 5px;
        }

        .browser-dots i {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--red);
        }

        .browser-dots i:nth-child(2) {
          background: #b9b9b9;
        }

        .browser-dots i:nth-child(3) {
          background: #686868;
        }

        .browser-top > span {
          max-width: 80%;
          overflow: hidden;
          padding: 4px 9px;
          border-radius: 20px;
          background: #292929;
          color: #c6c6c6;
          font-size: 8px;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        /* VIDEO PREVIEW */

        .preview-area {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 1.32 / 1;
          overflow: hidden;
          background: #e8e2d8;
        }

        .preview-image,
        .preview-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .preview-image {
          z-index: 0;
        }

        .preview-video {
          z-index: 1;
        }

        /* RED VISIT LINK */

        .visit-link {
          min-height: 47px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #ff4149;
          text-decoration: none;
          font-size: 10px;
          font-weight: 1000;
          letter-spacing: 2.5px;
          animation: redBlink 1.6s ease-in-out infinite;
          transition: background .3s ease;
        }

        .visit-link span {
          font-size: 17px;
          transition: transform .3s ease;
        }

        .visit-link:hover {
          background: rgba(255,255,255,.04);
        }

        .visit-link:hover span {
          transform: translate(4px,-4px);
        }

        @keyframes redBlink {
          0%, 100% {
            color: #e3262e;
            text-shadow: 0 0 3px rgba(227,38,46,.15);
          }

          50% {
            color: #ff0008;
            text-shadow: 0 0 12px rgba(227,38,46,.65);
          }
        }

        /* GET YOUR WEBSITE */

        .get-website-card {
          min-width: 0;
          min-height: 350px;
          padding: 25px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 23px;
          text-align: center;
          color: var(--ink);
          background: #e9e3d8;
          border: 1px solid rgba(0,0,0,.13);
          border-radius: 13px;
          box-shadow: 0 5px 0 rgba(0,0,0,.12);
          text-decoration: none;
          transition: transform .35s ease, box-shadow .35s ease;
        }

        .get-website-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 0 rgba(0,0,0,.12);
        }

        .plus-circle {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(0,0,0,.3);
          border-radius: 50%;
          color: var(--red);
          font-size: 38px;
          font-weight: 400;
          transition: .35s ease;
        }

        .get-website-card:hover .plus-circle {
          color: white;
          background: var(--red);
          border-color: var(--red);
          transform: rotate(90deg);
        }

        .get-website-card h2 {
          margin: 0;
          font-size: clamp(29px, 3vw, 39px);
          line-height: 1.05;
          font-weight: 850;
          letter-spacing: -1.7px;
        }

        .get-arrow {
          color: var(--red);
          font-size: 23px;
          transition: transform .3s ease;
        }

        .get-website-card:hover .get-arrow {
          transform: translate(4px,-4px);
        }

        /* FOOTER */

        .work-footer {
          padding: 48px 6% 0;
          color: white;
          background: #191919;
          text-align: center;
        }

        .work-footer > h2 {
          margin: 0 0 25px;
          font-size: clamp(19px, 3vw, 29px);
          font-weight: 900;
          letter-spacing: -.7px;
        }

        /* WHATSAPP 3D BUTTON */

        .whatsapp-button {
          min-height: 55px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 22px;
          border: 1px solid #46e68c;
          border-radius: 9px;
          color: white;
          background: linear-gradient(180deg, #32d879, #13a85b);
          box-shadow:
            0 5px 0 #087b3d,
            0 10px 20px rgba(20,180,90,.2),
            inset 0 1px 0 rgba(255,255,255,.3);
          text-decoration: none;
          font-size: 10px;
          font-weight: 950;
          letter-spacing: 1px;
          transition: .2s ease;
        }

        .whatsapp-button:hover {
          color: white;
          transform: translateY(-3px);
          box-shadow:
            0 8px 0 #087b3d,
            0 14px 23px rgba(20,180,90,.28);
        }

        .whatsapp-button:active {
          transform: translateY(3px);
          box-shadow: 0 2px 0 #087b3d;
        }

        .whatsapp-button > span:last-child {
          font-size: 17px;
        }

        /* FOOTER BOTTOM */

        .footer-bottom {
          min-height: 66px;
          margin-top: 55px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          border-top: 1px solid rgba(255,255,255,.15);
          text-align: left;
        }

        .footer-logo {
          color: white;
          text-decoration: none;
          font-size: 13px;
          font-weight: 1000;
          letter-spacing: -.5px;
        }

        .footer-logo span {
          color: var(--red);
        }

        .footer-bottom > span {
          color: #888;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        /* TABLET */

        @media (max-width: 950px) {
          .projects-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {

          .work-nav {
            min-height: 58px;
            padding: 0 5%;
          }

          .work-hero {
            padding: 70px 15px 60px;
          }

          .work-hero h1 {
            font-size: clamp(58px, 13vw, 78px);
          }

          .work-hero p {
            margin-top: 17px;
            font-size: 12px;
            letter-spacing: 1.3px;
          }

          .projects-section {
            width: 88%;
            padding: 0 0 70px;
          }

          .projects-grid {
            max-width: 390px;
            margin: auto;
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .project-image {
            height: 115px;
          }

          .get-website-card {
            min-height: 290px;
          }

          .work-footer {
            padding: 40px 5% 0;
          }

          .work-footer > h2 {
            font-size: 19px;
          }

          .whatsapp-button {
            min-height: 52px;
            padding: 0 15px;
            font-size: 9px;
          }

          .footer-bottom {
            margin-top: 42px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .work-page *,
          .work-page *::before,
          .work-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

    </main>
  );
}
