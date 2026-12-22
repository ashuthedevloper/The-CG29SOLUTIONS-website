"use client";

const WHATSAPP_NUMBER = "918435284659";

const services = [
  {
    number: "01",
    title: "Website Development",
    category: "DESIGN · DEVELOPMENT",
    description:
      "High-performing websites with a clear identity, responsive layouts and purposeful user journeys.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Modern website analytics displayed on a desktop screen",
    price: "₹3,499/-",
    priceNote: "STARTING FROM",
  },
  {
    number: "02",
    title: "Social Media Management",
    category: "STRATEGY · CONTENT",
    description:
      "A consistent social presence built through thoughtful content, creative direction and community care.",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Creative social media content displayed on a phone",
    price: "₹8,000/-",
    priceNote: "STARTING FROM",
  },
  {
    number: "03",
    title: "Video Editing",
    category: "REELS · BRAND FILMS",
    description:
      "Scroll-stopping reels and polished brand videos, edited to tell your story with clarity and energy.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Professional video editing workstation",
    price: "₹499/-",
    priceNote: "STARTING FROM",
  },
  {
    number: "04",
    title: "Meta Ads",
    category: "REACH · LEAD GENERATION",
    description:
      "Creative-led Facebook and Instagram campaigns designed to reach relevant audiences and generate enquiries.",
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Marketing team planning a digital advertising campaign",
    price: "₹2,499 + ₹4,000",
    priceNote: "MANAGEMENT FEE + AD BUDGET",
  },
  {
    number: "05",
    title: "Business Automation",
    category: "SYSTEMS · WORKFLOWS",
    description:
      "Smarter workflows that connect your tools, reduce repetitive tasks and give your team time back.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Technology circuit board representing business automation",
    price: "₹15,000/-",
    priceNote: "STARTING FROM",
  },
];

function enquiryLink(serviceTitle: string) {
  const message = `Hi CG29Solutions! I'm interested in ${serviceTitle}. Please share the details and next steps.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function ServicesShowcase() {
  return (
    <section className="cg-services" aria-labelledby="cg-services-title">
      <div className="cg-services__inner">
        <div className="cg-services__proof">
          <div className="cg-services__proof-intro">
            <span className="cg-services__eyebrow">CG29SOLUTIONS / WHAT WE DO</span>
            <p>Creative thinking. Practical digital solutions.</p>
          </div>
          <div className="cg-services__stat">
            <strong>20<span>+</span></strong>
            <small>Clients trusted us</small>
          </div>
          <div className="cg-services__stat">
            <strong>10<span>+</span></strong>
            <small>Projects delivered</small>
          </div>
        </div>

        <header className="cg-services__header">
          <h2 id="cg-services-title">
            <span className="cg-services__heading-our">OUR</span>{" "}
            <span className="cg-services__heading-services">SERVICES</span>
          </h2>
        </header>

        <div className="cg-services__grid">
          {services.map((service) => (
            <a
              className="cg-service-card"
              href={enquiryLink(service.title)}
              target="_blank"
              rel="noopener noreferrer"
              key={service.number}
              aria-label={`Enquire about ${service.title} on WhatsApp`}
            >
              <div className="cg-service-card__image-wrap">
                <img
                  className="cg-service-card__image"
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                />
                <span className="cg-service-card__arrow" aria-hidden="true">↗</span>
              </div>
              <div className="cg-service-card__content">
                <span className="cg-service-card__category">{service.category}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="cg-service-card__pricing" aria-label={`Price ${service.price}`}>
                  <span className="cg-service-card__price-label">{service.priceNote}</span>
                  <strong className="cg-service-card__price">{service.price}</strong>
                </div>
                <span className="cg-service-card__link">
                  Explore service <span aria-hidden="true">↗</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="cg-services__bottom">
          <div>
            <span className="cg-services__eyebrow">HAVE SOMETHING IN MIND?</span>
            <p>Let&apos;s make your next move count.</p>
          </div>
          <a
            className="cg-services__cta"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hi CG29Solutions! I'd like to discuss a project for my business."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Discuss a project <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <style jsx>{`
        .cg-services {
          width: 100%;
          box-sizing: border-box;
          padding: clamp(48px, 7vw, 92px) 22px;
          overflow: hidden;
          background: #f5f1e9;
          color: #1b1a17;
        }
        .cg-services__inner {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
        }
        .cg-services__eyebrow {
          display: block;
          color: #e53935;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: .17em;
          line-height: 1.5;
        }
        .cg-services__proof {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto auto;
          align-items: center;
          gap: clamp(22px, 5vw, 76px);
          padding-bottom: 25px;
          border-bottom: 1px solid rgba(27, 26, 23, .2);
          margin-bottom: clamp(42px, 6vw, 72px);
        }
        .cg-services__proof-intro p {
          margin: 7px 0 0;
          color: #686158;
          font-size: 13px;
        }
        .cg-services__stat {
          display: flex;
          flex-direction: column;
          gap: 5px;
          min-width: 118px;
        }
        .cg-services__stat strong {
          font-size: clamp(34px, 4vw, 48px);
          font-weight: 850;
          letter-spacing: -.075em;
          line-height: .95;
        }
        .cg-services__stat strong span { color: #e53935; }
        .cg-services__stat small {
          color: #686158;
          font-size: 11px;
          font-weight: 700;
        }
        .cg-services__header {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 0 34px;
          text-align: center;
        }
        .cg-services__header h2 {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0 .22em;
          margin: 0;
          font-size: clamp(34px, 5vw, 62px);
          font-weight: 900;
          letter-spacing: -.065em;
          line-height: 1;
        }
        .cg-services__heading-our { color: #1b1a17; }
        .cg-services__heading-services { color: #e53935; }
        .cg-services__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }
        .cg-service-card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid rgba(27, 26, 23, .1);
          background: #fbf9f4;
          color: inherit;
          text-decoration: none;
          transition: transform 240ms ease, box-shadow 240ms ease, border-color 240ms ease;
        }
        .cg-service-card:hover {
          transform: translateY(-5px);
          border-color: rgba(163, 59, 48, .35);
          box-shadow: 0 18px 42px rgba(40, 31, 22, .11);
        }
        .cg-service-card__image-wrap {
          position: relative;
          height: clamp(150px, 17vw, 205px);
          overflow: hidden;
          background: #ded8ce;
        }
        .cg-service-card__image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 500ms ease;
        }
        .cg-service-card:hover .cg-service-card__image { transform: scale(1.045); }
        .cg-service-card__arrow {
          position: absolute;
          right: 13px;
          bottom: 13px;
          display: grid;
          width: 36px;
          height: 36px;
          place-items: center;
          border-radius: 50%;
          background: #e53935;
          color: white;
          font-size: 20px;
          transition: transform 220ms ease;
        }
        .cg-service-card:hover .cg-service-card__arrow { transform: rotate(45deg); }
        .cg-service-card__content {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          padding: 19px 19px 20px;
        }
        .cg-service-card__category {
          color: #e53935;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: .13em;
        }
        .cg-service-card h3 {
          margin: 9px 0 7px;
          font-size: clamp(19px, 2vw, 24px);
          font-weight: 850;
          letter-spacing: -.045em;
          line-height: 1.12;
        }
        .cg-service-card p {
          margin: 0;
          color: #686158;
          font-size: 12px;
          line-height: 1.7;
        }
        
.cg-service-card__pricing {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 7px;
  width: 100%;
  box-sizing: border-box;
  margin-top: 19px;
  padding: 15px 14px;
  overflow: hidden;
  border: 1px solid rgba(229, 57, 53, .38);
  border-radius: 10px;
  background: linear-gradient(
    115deg,
    rgba(229, 57, 53, .10),
    rgba(229, 57, 53, .025)
  );
  box-shadow:
    0 0 12px rgba(229, 57, 53, .08),
    inset 0 0 12px rgba(229, 57, 53, .035);
  transition: border-color .3s ease, box-shadow .3s ease;
}

.cg-service-card:hover .cg-service-card__pricing {
  border-color: rgba(229, 57, 53, .8);
  box-shadow:
    0 0 15px rgba(229, 57, 53, .22),
    0 0 30px rgba(229, 57, 53, .12),
    inset 0 0 15px rgba(229, 57, 53, .06);
}


.cg-service-card__pricing {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  margin-top: 20px;
  padding: 16px;
  overflow: hidden;
  border: 2px solid #e53935;
  border-radius: 10px;
  background: #fff0ed;
  box-shadow: 0 0 12px rgba(229,57,53,.3);
}

.cg-service-card__price-label {
  display: block;
  color: #1b1a17;
  font-size: 10px;
  font-weight: 950;
  letter-spacing: .16em;
}

.cg-service-card__price {
  display: block;
  margin-top: 7px;
  color: #e53935;
  font-size: clamp(23px, 2.5vw, 30px);
  font-weight: 950;
  letter-spacing: -.05em;
  line-height: 1.25;
  animation: cgPriceFlash 1s ease-in-out infinite;
}

.cg-service-card:hover .cg-service-card__price {
  animation-duration: .5s;
}

@keyframes cgPriceFlash {
  0%, 100% {
    opacity: 1;
    text-shadow: 0 0 5px #e53935, 0 0 15px rgba(229,57,53,.7);
  }
  50% {
    opacity: .65;
    text-shadow: 0 0 12px #e53935, 0 0 28px rgba(229,57,53,.9);
  }
}

        .cg-service-card__link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 17px;
          color: #1b1a17;
          font-size: 11px;
          font-weight: 800;
        }
        .cg-service-card__link span { color: #e53935; font-size: 16px; }
        .cg-services__bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 30px;
          padding-top: 24px;
          border-top: 1px solid rgba(27, 26, 23, .2);
        }
        .cg-services__bottom p {
          margin: 6px 0 0;
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -.035em;
        }
        .cg-services__cta {
          display: inline-flex;
          align-items: center;
          gap: 25px;
          padding: 14px 18px;
          background: #1b1a17;
          color: #fffaf1;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          transition: background 200ms ease;
        }
        .cg-services__cta span { color: #ef5148; font-size: 18px; }
        .cg-services__cta:hover { background: #e53935; }
        .cg-services__cta:focus-visible,
        .cg-service-card:focus-visible {
          outline: 2px solid #e53935;
          outline-offset: 4px;
        }
        @media (max-width: 850px) {
          .cg-services__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cg-services__header { align-items: flex-start; flex-direction: column; gap: 15px; }
          .cg-services__header > p { max-width: 520px; }
        }
        @media (max-width: 540px) {
          .cg-services { padding: 44px 14px; }
          .cg-services__proof {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px 12px;
            margin-bottom: 42px;
          }
          .cg-services__proof-intro { grid-column: 1 / -1; }
          .cg-services__stat { min-width: 0; }
          .cg-services__stat strong { font-size: 39px; }
          .cg-services__header h2 { font-size: clamp(32px, 9vw, 46px); }
          .cg-services__grid { grid-template-columns: 1fr; gap: 14px; }
          .cg-service-card__image-wrap { height: 190px; }
          .cg-service-card__content { padding: 17px; }
          .cg-service-card__price { font-size: 23px; }
          .cg-services__bottom { align-items: flex-start; flex-direction: column; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cg-service-card, .cg-service-card__image, .cg-service-card__arrow, .cg-services__cta {
            transition: none !important;
          }
          .cg-service-card__price {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
