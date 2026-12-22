
"use client";

import { useRef, useState } from "react";

/* =========================================
   INLINE SOCIAL ICONS
========================================= */

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9.3h3.8v11.4H3.3V9.3Zm6.1 0H13v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.4 4.5 5.5v6.2h-3.8v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.6H9.4V9.3Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z" />
      <path d="M8.5 8.2c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.7 1.2 1.7 2.2 3 2.8.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .3-.2 1.3-.8 1.8-.5.5-1.3.7-2.1.5-1-.2-2.3-.7-3.8-2-1.5-1.3-2.5-2.9-2.8-3.9-.3-.9 0-1.7.3-2.2Z" />
    </svg>
  );
}

function VoiceIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M8 5.8c0-.8.9-1.3 1.6-.9l9 5.2a1.1 1.1 0 0 1 0 1.9l-9 5.2c-.7.4-1.6-.1-1.6-.9V5.8Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

/* =========================================
   TIME FORMAT
========================================= */

function formatTime(time: number) {
  if (!Number.isFinite(time)) return "0:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/* =========================================
   FOUNDER SOCIAL ICONS
========================================= */

function SocialIcons() {
  return (
    <div className="founder-socials" aria-label="Social media links">
      <a href="https://www.instagram.com/ashuyadav041/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className="social-icon instagram-icon">
        <InstagramIcon />
      </a>

      <a href="https://www.linkedin.com/in/satyam-yadavv/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="social-icon linkedin-icon">
        <LinkedInIcon />
      </a>

      <a href="https://wa.me/918435284659" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp" className="social-icon whatsapp-icon">
        <WhatsAppIcon />
      </a>
    </div>
  );
}

/* =========================================
   MEMBER INSTAGRAM
========================================= */

function MemberInstagram({
  href,
  username,
}: {
  href: string;
  username: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="member-social"
      aria-label={`Instagram ${username}`}
    >
      <span className="instagram-symbol">
        <InstagramIcon />
      </span>
      <span>{username}</span>
      <span className="instagram-arrow">↗</span>
    </a>
  );
}

/* =========================================
   INTERACTIVE MEMBER AUDIO PLAYER
========================================= */

function MemberVoice({ src, phone }: { src: string; phone: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const toggleVoice = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        if (audio.ended) audio.currentTime = 0;
        await audio.play();
      } catch (error) {
        console.error("Audio playback failed:", error);
        setIsPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (audio) setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) audioRef.current.currentTime = 0;
  };

  const progress = duration > 0
    ? Math.min((currentTime / duration) * 100, 100)
    : 0;

  return (
    <div className={`voice-player ${isPlaying ? "is-playing" : ""}`}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onDurationChange={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      <button
        type="button"
        className="member-voice"
        onClick={toggleVoice}
        aria-label={isPlaying ? "Pause introduction" : "Play introduction"}
        aria-pressed={isPlaying}
      >
        <span className="voice-play">
          {isPlaying ? <PauseIcon /> : <VoiceIcon />}
        </span>
        <span className="voice-button-text">
          <strong>{isPlaying ? "PLAYING MY INTRODUCTION" : "LISTEN TO MY INTRODUCTION"}</strong>
        </span>
        <span className="voice-wave" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i />
        </span>
      </button>

      <div className="voice-player-bottom">
        <span className="voice-current-time">{formatTime(currentTime)}</span>
        <div
          className="voice-progress-track"
          role="progressbar"
          aria-label="Audio playback progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
        >
          <span className="voice-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="voice-duration">{formatTime(duration)}</span>
      </div>

      <a className="member-phone" href={`tel:${phone}`} aria-label={`Call ${phone}`}>
        <span className="phone-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 3.5 4.8 5.2c-.8.7-.9 1.8-.5 2.8 2.2 5.5 6.2 9.5 11.7 11.7 1 .4 2.1.3 2.8-.5l1.7-2.2-4.2-3-2 2c-2.4-1.1-4.3-3-5.4-5.4l2-2-3.9-5.1Z" />
          </svg>
        </span>
        <span>{phone}</span>
        <span className="phone-call-label">CALL</span>
      </a>
    </div>
  );
}

/* =========================================
   MAIN ABOUT PAGE
========================================= */

export default function AboutPage() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [founderPlaying, setFounderPlaying] = useState(false);

  const playFounderVoice = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Founder audio playback failed:", error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <main className="about-page">

      {/* FOUNDER HERO */}

      <section className="founder-hero">

        <a href="/" className="back-home">
          <span>⇜</span>
          BACK TO HOME
        </a>

        <div className="hero-top">
          <span>CG29SOLUTIONS</span>
          <span>CREATIVE MINDS. DIGITAL IMPACT.</span>
        </div>

        <div className="founder-layout">

          <div className="founder-content" id="satyam-yadav">

            <span className="founder-label">
              <span className="label-dot" />
              FOUNDER — CG29SOLUTIONS
            </span>

            <div className="name-window">
              <h1 className="animated-name satyam-name">
                Satyam Yadav
              </h1>

              <h1 className="animated-name ashu-name">
                Ashu Yadav
              </h1>
            </div>

            <span className="founder-subtitle">
              FOUNDER & CREATIVE MIND
            </span>

            <p className="founder-bio">
              Hi, I'm Satyam, also known as Ashu.
              I founded CG29Solutions with a vision
              to help businesses build a powerful
              digital presence through creativity,
              technology and thoughtful design.
            </p>

            <div className="social-connect-label">
              LET'S CONNECT
            </div>

            <SocialIcons />

            <a
              href="https://www.instagram.com/ashuyadav041/"
              target="_blank"
              rel="noopener noreferrer"
              className="founder-instagram-handle"
            >
              <InstagramIcon />
              @ashuyadav041
            </a>

          </div>

          <div className="founder-visual">

            <div className="founder-flames">
              {Array.from({ length: 18 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>

            <div className="portrait-background" />

            <img
              src="/images/team/satyam-yadav.png"
              alt="Satyam Yadav - Founder"
              className="founder-portrait"
              fetchPriority="high"
            />

            <audio
              ref={audioRef}
              src="/audio/ashu-intro.mp3"
              preload="metadata"
              onPlay={() => setFounderPlaying(true)}
              onPause={() => setFounderPlaying(false)}
              onEnded={() => setFounderPlaying(false)}
            />

            <button
              type="button"
              className={`founder-speaker ${founderPlaying ? "founder-playing" : ""}`}
              onClick={playFounderVoice}
              aria-label={founderPlaying ? "Pause Ashu's introduction" : "Play Ashu's introduction"}
            >
              <span className="speaker-icon">
                {founderPlaying ? <PauseIcon /> : <VoiceIcon />}
              </span>
              <span>
                {founderPlaying ? "PAUSE MY INTRODUCTION" : "LISTEN TO MY INTRODUCTION"}
              </span>
            </button>

          </div>

        </div>

        <div className="hero-bottom">
          <span>IDEAS. CREATIVITY. EXECUTION.</span>
          <a href="#our-team">SCROLL TO EXPLORE ↓</a>
        </div>

      </section>

      {/* CO-FOUNDER - AASHISH */}

      <section className="cofounder-section">

        <div className="cofounder-inner">

          <div className="cofounder-image">

            <img
              src="/images/team/aashish-kushwaha.png"
              alt="Aashish Kushwaha - Co-Founder"
              loading="lazy"
            />

            <div className="image-social-actions">
              <MemberVoice src="/audio/aashish-intro.mp3" phone="9977698849" />
            </div>

          </div>

          <div className="cofounder-content">

            <span className="cofounder-label">
              THE PERSON BEHIND THE VISION
            </span>

            <h2>
              AASHISH
              <br />
              <span>KUSHWAHA.</span>
            </h2>

            <span className="cofounder-role">
              CO-FOUNDER — CG29SOLUTIONS
            </span>

            <p>
              Hi, I'm Aashish Kushwaha, Co-Founder of
              CG29Solutions. I believe great ideas deserve
              great execution. I work alongside the team
              to build meaningful digital experiences and
              help businesses grow.
            </p>

           <a
  href="https://www.instagram.com/aashish041_/"
  target="_blank"
  rel="noopener noreferrer"
  className="member-social cofounder-instagram"
  aria-label="Visit Aashish Kushwaha on Instagram"
>
  <span className="instagram-symbol">
    <InstagramIcon />
  </span>

  <span>@aashish041_</span>

  <span className="instagram-arrow">↗</span>
</a>
          </div>

        </div>

      </section>

      {/* OUR TEAM */}

      <section className="team-section" id="our-team">

        <div className="team-heading">

          <span className="section-label">
            THE PEOPLE BEHIND CG29SOLUTIONS
          </span>

          <h2>
            KNOW OUR <span>TEAM.</span>
          </h2>

          <p>
            Different talents. One shared vision.
            Meet the creative minds behind our work.
          </p>

        </div>

        <div className="team-members">

          {/* SAKSHAM */}

          <article className="member-profile saksham-profile">

            <div className="member-content">

              <span className="member-number">
                01 / OUR TEAM
              </span>

              <h3>
                SAKSHAM
                <br />
                <span>YADAV.</span>
              </h3>

              <span className="member-role">
                UI/UX DESIGNER
              </span>

              <p>
                Hi, I'm Saksham Yadav, UI/UX Designer at
                CG29Solutions. I love turning ideas into
                clean, modern and user-friendly designs.
                My focus is creating digital experiences
                that look great and feel effortless to use.
              </p>

              <MemberInstagram
                href="https://www.instagram.com/sakshamyadav041/"
                username="@sakshamyadav041"
              />

            </div>

            <div className="member-image">

              <img
                src="/images/team/saksham-yadav.png"
                alt="Saksham Yadav - UI/UX Designer"
                loading="lazy"
              />

              <div className="image-social-actions">
                <MemberVoice src="/audio/saksham-intro.mp3" phone="9243168375" />
              </div>

            </div>

          </article>

          {/* KRISH */}

          <article className="member-profile krish-profile">

            <div className="member-image">

              <img
                src="/images/team/krish-yadav.png"
                alt="Krish Yadav - Social Media Handler"
                loading="lazy"
              />

              <div className="image-social-actions">
                <MemberVoice src="/audio/krish-intro.mp3" phone="8815731787" />
              </div>

            </div>

            <div className="member-content">

              <span className="member-number">
                02 / OUR TEAM
              </span>

              <h3>
                KRISH
                <br />
                <span>YADAV.</span>
              </h3>

              <span className="member-role">
                SOCIAL MEDIA HANDLER
              </span>

              <p>
                Hi, I'm Krish Yadav, Social Media Handler
                at CG29Solutions. I enjoy creating engaging
                content and helping brands build a strong
                connection with their audience through
                creative social media communication.
              </p>

              <MemberInstagram
                href="https://www.instagram.com/krishyadav041/"
                username="@krishyadav041"
              />

            </div>

          </article>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="closing-section">

        <span className="section-label">
          HAVE AN IDEA? LET'S BUILD IT.
        </span>

        <h2>
          LET'S MAKE
          <br />
          IT <span>HAPPEN.</span>
        </h2>

        <p>
          Great ideas deserve great execution.
          Let's create something meaningful together.
        </p>

        <a
          href="https://wa.me/918435284659?text=Hi%2C%20I%20want%20to%20start%20a%20project%20with%20CG29Solutions."
          target="_blank"
          rel="noopener noreferrer"
          className="closing-button"
        >
          START A PROJECT
          <span>➟</span>
        </a>

      </section>

      {/* COMPLETE PAGE CSS */}

      <style jsx global>{`

        .about-page {
          width: 100%;
          overflow: hidden;
          color: #24231f;
          background: #f8f7f4;
        }

        .back-home {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          width: fit-content;
          padding: 11px 18px;
          margin-bottom: 18px;
          border: 1px solid #d6cec3;
          color: #29251f;
          background: transparent;
          text-decoration: none;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: .1em;
          transition: all .3s ease;
        }

        .back-home span {
          font-size: 18px;
          color: #e52b25;
          transition: transform .3s ease;
        }

        .back-home:hover {
          background: #29251f;
          color: white;
          border-color: #29251f;
        }

        .back-home:hover span {
          transform: translateX(-4px);
        }

        /* FOUNDER HERO */

        .founder-hero {
          min-height: 760px;
          padding: 27px 6%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .hero-top,
        .hero-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          color: #777168;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .13em;
        }

        .hero-bottom a {
          color: inherit;
          text-decoration: none;
        }

        .founder-layout {
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          align-items: center;
          gap: 40px;
          width: 100%;
          max-width: 1330px;
          margin: auto;
          padding: 45px 0;
        }

        .founder-content {
          position: relative;
          z-index: 2;
          animation: revealUp .9s ease both;
        }

        .founder-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 30px;
          color: #777168;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: .13em;
        }

        .label-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #e52b25;
        }

        .name-window {
          position: relative;
          height: 100px;
          overflow: hidden;
          display: flex;
          align-items: center;
        }

        .animated-name {
          position: absolute;
          margin: 0;
          font-size: clamp(48px, 5.2vw, 74px);
          font-weight: 950;
          letter-spacing: -.065em;
          line-height: 1.1;
          white-space: nowrap;
        }

        .satyam-name {
          color: #fff;
          -webkit-text-stroke: 1.9px #24231f;
          animation: satyamSwitch 6s infinite;
        }

        .ashu-name {
          color: #e52b25;
          -webkit-text-stroke: 1.3px #24231f;
          paint-order: stroke fill;
          opacity: 0;
          animation: ashuSwitch 6s infinite;
        }

        .founder-subtitle {
          display: block;
          margin-top: 8px;
          color: #ff0000;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .16em;
        }

        .founder-bio {
          max-width: 430px;
          margin: 25px 0;
          color: #777168;
          font-size: 15px;
          line-height: 1.9;
        }

        /* FOUNDER SOCIALS */

        .social-connect-label {
          margin-bottom: 14px;
          color: #777168;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .18em;
        }

        .founder-socials {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .social-icon {
          width: 47px;
          height: 47px;
          display: grid;
          place-items: center;
          border: 1px solid #c9bfb2;
          border-radius: 50%;
          color: #29251f;
          background: transparent;
          text-decoration: none;
          transition: .3s ease;
        }

        .social-icon:hover {
          color: white;
          background: #e52b25;
          border-color: #e52b25;
          transform: translateY(-5px);
        }

        .founder-instagram-handle {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 13px;
          color: #e52b25;
          text-decoration: none;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: .04em;
          transition: .3s ease;
        }

        .founder-instagram-handle:hover {
          text-decoration: underline;
          transform: translateX(3px);
        }

        /* FOUNDER IMAGE */

        .founder-visual {
          position: relative;
          height: 590px;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          overflow: visible;
          isolation: isolate;
          animation: revealUp 1s ease both;
        }

        .founder-flames {
          position: absolute;
          z-index: 1;
          inset: -100px -50px -30px;
          overflow: hidden;
          pointer-events: none;
        }

        .founder-flames span {
          position: absolute;
          bottom: -180px;
          width: 4px;
          height: 180px;
          border-radius: 50%;
          background: linear-gradient(to top, transparent, #ff0000, #ff3030, transparent);
          box-shadow: 0 0 12px #ff0000, 0 0 25px #ff2020;
          animation: flameRise 2.5s linear infinite;
        }

        .founder-flames span:nth-child(1) { left: 5%; animation-delay: 0s; }
        .founder-flames span:nth-child(2) { left: 15%; animation-delay: .5s; }
        .founder-flames span:nth-child(3) { left: 25%; animation-delay: 1s; }
        .founder-flames span:nth-child(4) { left: 35%; animation-delay: .3s; }
        .founder-flames span:nth-child(5) { left: 45%; animation-delay: .8s; }
        .founder-flames span:nth-child(6) { left: 55%; animation-delay: 1.2s; }
        .founder-flames span:nth-child(7) { left: 65%; animation-delay: .2s; }
        .founder-flames span:nth-child(8) { left: 75%; animation-delay: .7s; }
        .founder-flames span:nth-child(9) { left: 85%; animation-delay: 1.4s; }
        .founder-flames span:nth-child(10) { left: 95%; animation-delay: .4s; }
        .founder-flames span:nth-child(11) { left: 10%; animation-delay: 1.5s; }
        .founder-flames span:nth-child(12) { left: 30%; animation-delay: 1.8s; }
        .founder-flames span:nth-child(13) { left: 50%; animation-delay: 2s; }
        .founder-flames span:nth-child(14) { left: 70%; animation-delay: 1.7s; }
        .founder-flames span:nth-child(15) { left: 90%; animation-delay: 2.1s; }
        .founder-flames span:nth-child(16) { left: 20%; animation-delay: 2.2s; }
        .founder-flames span:nth-child(17) { left: 60%; animation-delay: 2.3s; }
        .founder-flames span:nth-child(18) { left: 80%; animation-delay: 2.4s; }

        @keyframes flameRise {
          0% { transform: translateY(0); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-700px); opacity: 0; }
        }

        .portrait-background {
          position: absolute;
          bottom: 0;
          width: 78%;
          height: 78%;
          border-radius: 50% 50% 0 0;
          background: #eeece6;
        }

       /* MOBILE FOUNDER AVATAR ADJUSTMENT */
@media (max-width: 768px) {
  .founder-portrait {
    position: relative;
    z-index: 2;
    width: 140%;
    height: 155%;
    max-width: none;
    display: block;
    object-fit: contain;
    object-position: center bottom;
    transform: translateY(25px) scale(1.05);
    transform-origin: center bottom;
  }
}
        /* FOUNDER VOICE */

        .founder-speaker {
          position: absolute;
          z-index: 5;
          bottom: -54px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 10px 17px;
          border: 1px solid #c8b8a7;
          border-radius: 40px;
          background: #f8f7f4;
          color: #29251f;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: .08em;
          white-space: nowrap;
          cursor: pointer;
          transition: .3s ease;
        }

        .speaker-icon {
          display: grid;
          place-items: center;
          color: #e52b25;
        }

        .founder-speaker:hover {
          color: white;
          background: #29251f;
          border-color: #29251f;
          transform: translateX(-50%) translateY(-3px);
        }

        .founder-speaker:hover .speaker-icon {
          color: white;
        }

        .founder-playing {
          color: white;
          background: #e52b25;
          border-color: #e52b25;
        }

        .founder-playing .speaker-icon {
          color: white;
        }

        .hero-bottom {
          margin-top: 65px;
        }

        /* CO-FOUNDER */

        .cofounder-section {
          padding: 130px 6%;
          background: #f0eee9;
        }

        .cofounder-inner {
          max-width: 1350px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          align-items: center;
          gap: 65px;
        }

        .cofounder-image {
          position: relative;
          z-index: 1;
          pointer-events: none;
          width: 100%;
          height: 800px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          overflow: visible;
          background: transparent;
        }

        .cofounder-image > img {
          width: 145%;
          height: calc(100% - 105px);
          min-height: 0;
          max-width: none;
          display: block;
          object-fit: contain;
          object-position: center bottom;
          transform: scale(1.3);
          transform-origin: center bottom;
          transition: transform .45s ease;
        }

        .cofounder-image:hover > img {
          transform: scale(1.36);
        }

        .cofounder-content {
          position: relative;
          z-index: 20;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          isolation: isolate;
        }

        /* Keep the Co-Founder Instagram link above the oversized portrait */
        .cofounder-content .cofounder-instagram {
          position: relative;
          z-index: 30;
          display: inline-flex;
          pointer-events: auto;
          cursor: pointer;
          user-select: none;
          transform: translateZ(0);
        }

        .cofounder-content .cofounder-instagram:hover {
          color: #e52b25;
          border-color: #e52b25;
          background: #fff;
          transform: translateY(-3px);
          box-shadow: 0 9px 22px rgba(229, 43, 37, .13);
        }

        .cofounder-content .cofounder-instagram:hover .instagram-arrow {
          transform: translate(3px, -3px);
        }

        .cofounder-content .cofounder-instagram:focus-visible {
          outline: 3px solid rgba(229, 43, 37, .35);
          outline-offset: 4px;
        }

        .cofounder-label {
          color: #e52b25;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: .16em;
          margin-bottom: 22px;
        }

        .cofounder-content h2 {
          margin: 0;
          color: #24231f;
          font-size: clamp(50px, 6vw, 82px);
          font-weight: 950;
          line-height: .98;
          letter-spacing: -.07em;
        }

        .cofounder-content h2 span {
          color: #e52b25;
        }

        .cofounder-role {
          margin-top: 22px;
          color: #e52b25;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .14em;
        }

        .cofounder-content p {
          max-width: 460px;
          margin: 23px 0 18px;
          color: #777168;
          font-size: 15px;
          line-height: 1.95;
        }

        /* TEAM HEADING */

        .team-section {
          padding: 110px 6% 100px;
          background: #f8f7f4;
        }

        .team-heading {
          max-width: 850px;
          margin: 0 auto 100px;
          text-align: center;
        }

        .section-label {
          color: #ff0000;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: .17em;
        }

        .team-heading h2 {
          margin: 20px 0;
          font-size: clamp(45px, 6vw, 78px);
          font-weight: 950;
          letter-spacing: -.07em;
          line-height: 1;
        }

        .team-heading h2 span {
          color: #ff0000;
        }

        .team-heading p {
          max-width: 480px;
          margin: 0 auto;
          color: #777168;
          font-size: 14px;
          line-height: 1.8;
        }

        /* TEAM LAYOUT */

        .team-members {
          max-width: 1120px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 125px;
        }

        .member-profile {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 95px;
          width: 100%;
        }

        .member-image {
          width: 100%;
          height: 570px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          overflow: visible;
          background: transparent;
        }

        .member-image > img {
          width: 100%;
          height: calc(100% - 105px);
          min-height: 0;
          display: block;
          object-fit: contain;
          object-position: center bottom;
          transition: transform .6s ease;
        }

        .member-image:hover > img {
          transform: scale(1.045);
        }

        .member-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .member-number {
          margin-bottom: 25px;
          color: #e52b25;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: .16em;
        }

        .member-content h3 {
          margin: 0;
          color: #24231f;
          font-size: clamp(42px, 5vw, 65px);
          font-weight: 950;
          letter-spacing: -.07em;
          line-height: .98;
        }

        .member-content h3 span {
          color: #e52b25;
        }

        .member-role {
          margin-top: 20px;
          color: #e52b25;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .14em;
        }

        .member-content p {
          max-width: 430px;
          margin: 23px 0 18px;
          color: #777168;
          font-size: 14px;
          line-height: 1.95;
        }

        /* AUDIO PLAYER UNDER IMAGE */

        .image-social-actions {
          pointer-events: auto;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin-top: 20px;
          position: relative;
          z-index: 3;
        }

        .voice-player {
          width: min(100%, 285px);
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        /* PREMIUM INTRODUCTION BUTTON */

        .member-voice {
          width: 100%;
          min-height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 11px 17px;
          border: 1px solid #cfc8bd;
          border-radius: 999px;
          background: #fbfaf7;
          color: #29251f;
          box-shadow: 0 5px 16px rgba(35, 29, 25, .06);
          cursor: pointer;
          position: relative;
          overflow: hidden;
          text-align: center;
          transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease, background .3s ease;
        }

        .member-voice::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 20%, rgba(229,43,37,.08) 48%, transparent 75%);
          transform: translateX(-120%);
          transition: transform .7s ease;
          pointer-events: none;
        }

        .member-voice:hover::before { transform: translateX(120%); }
        .member-voice:hover {
          transform: translateY(-3px);
          border-color: #e52b25;
          background: #fff;
          box-shadow: 0 10px 24px rgba(229,43,37,.12);
        }
        .member-voice:active { transform: translateY(-1px) scale(.985); }

        .voice-play {
          width: 28px;
          height: 28px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          color: #e52b25;
          transition: transform .3s ease;
        }
        .member-voice:hover .voice-play { transform: scale(1.12); }
        .is-playing .voice-play { animation: playPulse 1.6s ease-in-out infinite; }

        @keyframes playPulse {
          0%, 100% { filter: drop-shadow(0 0 0 rgba(229,43,37,0)); }
          50% { filter: drop-shadow(0 0 5px rgba(229,43,37,.5)); }
        }

        .voice-button-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 0;
          text-align: center;
        }
        .voice-button-text strong {
          color: #29251f;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .105em;
          line-height: 1.3;
          white-space: nowrap;
        }

        .voice-wave {
          height: 23px;
          display: flex;
          align-items: center;
          gap: 2px;
          flex-shrink: 0;
        }
        .voice-wave i {
          display: block;
          width: 2px;
          height: 7px;
          border-radius: 5px;
          background: #e52b25;
          opacity: .75;
          transform: scaleY(.8);
        }
        .is-playing .voice-wave i {
          opacity: 1;
          animation: voiceWave .55s ease-in-out infinite alternate;
        }
        .is-playing .voice-wave i:nth-child(2) { animation-delay: .12s; }
        .is-playing .voice-wave i:nth-child(3) { animation-delay: .24s; }
        .is-playing .voice-wave i:nth-child(4) { animation-delay: .08s; }
        .is-playing .voice-wave i:nth-child(5) { animation-delay: .2s; }
        .is-playing .voice-wave i:nth-child(6) { animation-delay: .32s; }
        .is-playing .voice-wave i:nth-child(7) { animation-delay: .15s; }

        @keyframes voiceWave {
          from { transform: scaleY(.45); }
          to { transform: scaleY(2.1); }
        }

        .voice-player-bottom {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 5px;
        }
        .voice-current-time,
        .voice-duration {
          color: #8b817a;
          font-size: 9px;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }
        .voice-progress-track {
          position: relative;
          height: 3px;
          flex: 1;
          overflow: hidden;
          border-radius: 20px;
          background: #ded8d0;
        }
        .voice-progress-fill {
          position: absolute;
          inset: 0 auto 0 0;
          width: 0;
          border-radius: inherit;
          background: #e52b25;
          transition: width .12s linear;
        }

        .member-phone {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          align-self: center;
          gap: 8px;
          width: fit-content;
          margin-top: 5px;
          padding: 7px 12px;
          border: 1px solid #e2dbd2;
          border-radius: 999px;
          color: #625b54;
          background: rgba(255,255,255,.62);
          text-decoration: none;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: .06em;
          font-variant-numeric: tabular-nums;
          transition: .3s ease;
        }
        .phone-icon {
          display: grid;
          place-items: center;
          color: #e52b25;
        }
        .phone-call-label {
          margin-left: 3px;
          padding-left: 9px;
          border-left: 1px solid #ded5ca;
          color: #e52b25;
          font-size: 8px;
          font-weight: 950;
          letter-spacing: .12em;
        }
        .member-phone:hover {
          color: #e52b25;
          border-color: #e52b25;
          background: #fff;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(229,43,37,.08);
        }

        /* INSTAGRAM UNDER INTRO */

        .member-social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: fit-content;
          margin-top: 3px;
          padding: 8px 13px 8px 8px;
          border: 1px solid #e3d8cd;
          border-radius: 30px;
          color: #777168;
          background: #f0eee9;
          text-decoration: none;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: .04em;
          transition: .3s ease;
        }

        .instagram-symbol {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: #fff;
          background: linear-gradient(135deg, #f04b43, #b90045, #7337a6);
        }

        .instagram-arrow {
          color: #e52b25;
          font-size: 15px;
          transition: transform .3s ease;
        }

        .member-social:hover {
          color: #e52b25;
          border-color: #e52b25;
          background: #fff;
          transform: translateY(-2px);
        }

        .member-social:hover .instagram-arrow {
          transform: translate(2px, -2px);
        }

        /* FINAL CTA */

        .closing-section {
          min-height: 460px;
          padding: 90px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .closing-section h2 {
          margin: 24px 0 20px;
          font-size: clamp(52px, 7vw, 88px);
          font-weight: 950;
          letter-spacing: -.075em;
          line-height: .98;
        }

        .closing-section h2 span {
          color: #ff0000;
        }

        .closing-section p {
          max-width: 420px;
          margin: 0 0 27px;
          color: #777168;
          font-size: 14px;
          line-height: 1.8;
        }

        .closing-button {
          display: inline-flex;
          align-items: center;
          gap: 28px;
          padding: 10px 12px 10px 20px;
          border-radius: 40px;
          background: #29251f;
          color: white;
          text-decoration: none;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: .1em;
          transition: .3s ease;
        }

        .closing-button span {
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background: #ff0000;
          font-size: 18px;
        }

        .closing-button:hover {
          background: #ff0000;
          transform: translateY(-3px);
        }

        /* ANIMATIONS */

        @keyframes satyamSwitch {
          0%, 38% {
            opacity: 1;
            transform: translateY(0);
          }
          45%, 92% {
            opacity: 0;
            transform: translateY(-22px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ashuSwitch {
          0%, 38% {
            opacity: 0;
            transform: translateY(22px);
          }
          45%, 92% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(22px);
          }
        }

        @keyframes revealUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 700px) {

          .founder-hero {
            min-height: auto;
            padding: 18px 22px 22px;
          }

          .hero-top,
          .hero-bottom {
            font-size: 7px;
            letter-spacing: .06em;
          }

          .hero-top span:last-child {
            text-align: right;
          }

          .founder-layout {
            display: flex;
            flex-direction: column;
            gap: 20px;
            padding: 25px 0 30px;
          }

          .founder-visual {
  order: 1;
  position: relative;
  width: 100%;
  height: min(100vw, 430px);
  min-height: 330px;
  margin-bottom: 55px;
  overflow: visible;
}

          .founder-portrait {
  position: relative;
  z-index: 2;

  width: 100%;
  height: 100%;
  max-width: 100%;

  display: block;
  object-fit: contain;
  object-position: center bottom;

  transform: scale(1);
  transform-origin: center bottom;
}
          .founder-content {
            order: 2;
            width: 100%;
          }

          .founder-label {
            margin-bottom: 15px;
            font-size: 9px;
          }

          .name-window {
            height: 65px;
          }

          .animated-name {
            font-size: clamp(39px, 10vw, 57px);
          }

          .founder-subtitle {
            font-size: 9px;
          }

          .founder-bio {
            margin: 17px 0 20px;
            font-size: 13px;
            line-height: 1.8;
          }

          .founder-socials {
            gap: 11px;
          }

          .social-icon {
            width: 43px;
            height: 43px;
          }

          .founder-speaker {
            bottom: -45px;
            font-size: 8px;
          }

          .hero-bottom {
            margin-top: 10px;
          }

          /* CO-FOUNDER MOBILE */

          .cofounder-section {
            padding: 75px 22px;
          }

          .cofounder-inner {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .cofounder-image {
            width: 100%;
            height: min(150vw, 700px);
            min-height: 500px;
          }

          .cofounder-image > img {
            width: 130%;
            height: calc(100% - 105px);
            object-fit: contain;
            object-position: center bottom;
            transform: scale(1.2);
          }

          .cofounder-image:hover > img {
            transform: scale(1.25);
          }

          .cofounder-content h2 {
            font-size: clamp(46px, 11vw, 64px);
          }

          .cofounder-content p {
            font-size: 13px;
          }
            .cofounder-instagram {
  position: relative;
  z-index: 10;
  pointer-events: auto;
  cursor: pointer;
}

          /* TEAM MOBILE */

          .team-section {
            padding: 75px 22px;
          }

          .team-heading {
            margin-bottom: 65px;
          }

          .team-heading h2 {
            font-size: clamp(40px, 10vw, 58px);
          }

          .team-heading p {
            font-size: 13px;
          }

          .team-members {
            gap: 75px;
          }

          .member-profile {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .member-image {
            height: 450px;
          }

          .member-image > img {
            height: calc(100% - 105px);
          }

          .member-content h3 {
            font-size: clamp(42px, 11vw, 58px);
          }

          .member-content p {
            font-size: 13px;
          }

          .image-social-actions {
            margin-top: 15px;
          }

          .voice-player {
            width: min(100%, 285px);
          }

          .krish-profile .member-image {
            order: 1;
          }

          .krish-profile .member-content {
            order: 2;
          }

          /* CLOSING MOBILE */

          .closing-section {
            min-height: 370px;
            padding: 75px 20px;
          }

          .closing-section h2 {
            font-size: clamp(43px, 11vw, 60px);
          }

        }

        /* ACCESSIBILITY */

        .member-voice:focus-visible,
        .founder-speaker:focus-visible,
        .member-social:focus-visible,
         .member-phone:focus-visible {
          outline: 3px solid #e52b25;
          outline-offset: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          .about-page *,
          .about-page *::before,
          .about-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

    </main>
  );
}
