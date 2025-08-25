import React from 'react';



// דף הבית

export default function Home() {
  return (
    <div className="library-container">
      {/* רקע עם שכבות מרובות */}
      <div className="background-layer-1"></div>
      <div className="background-layer-2"></div>
      <div className="background-layer-3"></div>
      
      {/* כוכבים וחלקיקים */}
      {Array.from({ length: 25 }, (_, i) => (
        <div
          key={`star-${i}`}
          className="sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            fontSize: `${0.8 + Math.random() * 0.8}rem`
          }}
        >
          🎉
        </div>
      ))}

      {/* חלקיקים סגולים */}
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={`particle-${i}`}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 4}s`
          }}
        ></div>
      ))}

      {/* אורות זוהרים */}
      <div className="glow-orb glow-orb-1"></div>
      <div className="glow-orb glow-orb-2"></div>
      <div className="glow-orb glow-orb-3"></div>

      {/* תוכן עיקרי */}
      <div className="content-wrapper">
        <h1 className="main-title">
          <span className="title-char">📚</span>
          <span className="title-text">Welcome to the Library</span>
          <span className="title-char">📚</span>
        </h1>

        <p className="subtitle">
          Browse our collection, explore books, and manage your favorites!
        </p>

        <div className="books-container">
          {[1, 2, 3].map((book, index) => (
            <div key={index} className="dancing-book">
              <div className="book-glow"></div>
              <span className="book-emoji">📖</span>
            </div>
          ))}
        </div>
      </div>











      <style jsx>{`
        .library-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding: 4rem 2rem 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .background-layer-1 {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 80%, #1a0033 0%, transparent 50%),
                     radial-gradient(circle at 80% 20%, #2d004d 0%, transparent 50%),
                     radial-gradient(circle at 40% 40%, #4a0e4e 0%, transparent 50%),
                     linear-gradient(135deg, #0f001a, #1a0033, #2d004d);
          animation: backgroundPulse 12s ease-in-out infinite;
          z-index: -10;
        }

        .background-layer-2 {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: conic-gradient(from 0deg at 50% 50%, 
            transparent 0deg, 
            rgba(138, 43, 226, 0.1) 60deg, 
            transparent 120deg,
            rgba(147, 0, 211, 0.15) 180deg,
            transparent 240deg,
            rgba(75, 0, 130, 0.1) 300deg,
            transparent 360deg);
          animation: backgroundRotate 20s linear infinite;
          z-index: -9;
        }

        .background-layer-3 {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(ellipse at center, transparent 40%, rgba(138, 43, 226, 0.05) 100%);
          animation: backgroundBreath 8s ease-in-out infinite;
          z-index: -8;
        }

        @keyframes backgroundPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }

        @keyframes backgroundRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes backgroundBreath {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }

        .sparkle {
          position: fixed;
          animation: sparkleComplex 4s ease-in-out infinite;
          z-index: -5;
          pointer-events: none;
        }

        @keyframes sparkleComplex {
          0%, 100% {
            transform: translateY(0px) rotate(0deg) scale(0.5);
            opacity: 0.3;
            filter: hue-rotate(0deg);
          }
          25% {
            transform: translateY(-40px) rotate(90deg) scale(1.2);
            opacity: 1;
            filter: hue-rotate(90deg);
          }
          50% {
            transform: translateY(20px) rotate(180deg) scale(0.8);
            opacity: 0.7;
            filter: hue-rotate(180deg);
          }
          75% {
            transform: translateY(-20px) rotate(270deg) scale(1.1);
            opacity: 0.9;
            filter: hue-rotate(270deg);
          }
        }

        .particle {
          position: fixed;
          width: 4px;
          height: 4px;
          background: radial-gradient(circle, #ba68c8, transparent);
          border-radius: 50%;
          animation: particleFloat infinite ease-in-out;
          z-index: -6;
          pointer-events: none;
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translateY(0px) translateX(0px) scale(0.5);
            opacity: 0.4;
          }
          33% {
            transform: translateY(-60px) translateX(30px) scale(1);
            opacity: 1;
          }
          66% {
            transform: translateY(30px) translateX(-20px) scale(0.7);
            opacity: 0.6;
          }
        }

        .glow-orb {
          position: fixed;
          border-radius: 50%;
          filter: blur(40px);
          pointer-events: none;
          z-index: -7;
        }

        .glow-orb-1 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(138, 43, 226, 0.4), transparent);
          top: 10%;
          left: 15%;
          animation: orbFloat1 15s ease-in-out infinite;
        }

        .glow-orb-2 {
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(147, 0, 211, 0.3), transparent);
          bottom: 20%;
          right: 20%;
          animation: orbFloat2 12s ease-in-out infinite reverse;
        }

        .glow-orb-3 {
          width: 150px;
          height: 150px;
          background: radial-gradient(circle, rgba(75, 0, 130, 0.5), transparent);
          top: 60%;
          left: 70%;
          animation: orbFloat3 18s ease-in-out infinite;
        }

        @keyframes orbFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, -80px) scale(1.2); }
        }

        @keyframes orbFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-60px, 40px) scale(0.8); }
        }

        @keyframes orbFloat3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -50px) scale(1.1); }
        }

        .content-wrapper {
          position: relative;
          z-index: 5;
        }

        .main-title {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          margin-bottom: 1.5rem;
          font-family: 'Georgia', serif;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          animation: slideInLeft 2s ease-out;
          position: relative;
        }

        .title-char {
          font-size: 1.2em;
          animation: charPulse 3s ease-in-out infinite;
          filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
        }

        .title-char:first-child {
          animation-delay: 0s;
        }

        .title-char:last-child {
          animation-delay: 0.5s;
        }

        @keyframes charPulse {
          0%, 100% { 
            transform: scale(1) rotate(0deg); 
            filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
          }
          50% { 
            transform: scale(1.3) rotate(10deg); 
            filter: drop-shadow(0 0 40px rgba(255, 215, 0, 1));
          }
        }

        .title-text {
          background: linear-gradient(
            45deg,
            #ffffff 0%,
            #e1bee7 15%,
            #ce93d8 30%,
            #ba68c8 45%,
            #ab47bc 60%,
            #9c27b0 75%,
            #8e24aa 90%,
            #ffffff 100%
          );
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: titleMegaGradient 3s ease-in-out infinite;
          text-shadow: 0 0 60px rgba(171, 71, 188, 0.8);
          position: relative;
        }

        .title-text::before {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: textShine 4s ease-in-out infinite;
        }

        @keyframes titleMegaGradient {
          0%, 100% { 
            background-position: 0% 50%; 
            transform: scale(1);
          }
          50% { 
            background-position: 100% 50%; 
            transform: scale(1.02);
          }
        }

        @keyframes textShine {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-150px) rotate(-5deg); }
          100% { opacity: 1; transform: translateX(0) rotate(0deg); }
        }

        .subtitle {
          color: #e1bee7;
          font-size: 1.4rem;
          max-width: 600px;
          line-height: 1.6;
          animation: slideInRight 2.5s ease-out;
          margin-bottom: 4rem;
          text-shadow: 0 0 30px rgba(225, 190, 231, 0.6);
          position: relative;
        }

        .subtitle::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #ab47bc, #ce93d8, #ab47bc, transparent);
          animation: underlineGlow 3s ease-in-out infinite;
        }

        @keyframes underlineGlow {
          0%, 100% { 
            opacity: 0.5; 
            box-shadow: 0 0 10px rgba(171, 71, 188, 0.5); 
          }
          50% { 
            opacity: 1; 
            box-shadow: 0 0 30px rgba(171, 71, 188, 1); 
          }
        }

        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(150px) rotate(5deg); }
          100% { opacity: 1; transform: translateX(0) rotate(0deg); }
        }

        .books-container {
          display: flex;
          gap: 3rem;
          animation: fadeIn 3s ease-in-out;
          position: relative;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: scale(0.5) rotate(180deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }

        .dancing-book {
          position: relative;
          font-size: 5rem;
          animation: megaDance 2.5s infinite ease-in-out;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .book-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120px;
          height: 120px;
          background: radial-gradient(circle, rgba(171, 71, 188, 0.6), rgba(206, 147, 216, 0.3), transparent);
          border-radius: 50%;
          animation: glowPulse 2s ease-in-out infinite;
          z-index: -1;
        }

        .book-emoji {
          position: relative;
          z-index: 1;
          filter: drop-shadow(0 0 25px rgba(171, 71, 188, 0.9));
        }

        .dancing-book:hover {
          transform: scale(1.4) rotate(15deg);
          animation-play-state: paused;
        }

        .dancing-book:hover .book-glow {
          width: 180px;
          height: 180px;
          background: radial-gradient(circle, rgba(171, 71, 188, 0.9), rgba(206, 147, 216, 0.6), transparent);
        }

        .dancing-book:nth-child(1) {
          animation-delay: 0s;
        }

        .dancing-book:nth-child(2) {
          animation-delay: 0.4s;
        }

        .dancing-book:nth-child(3) {
          animation-delay: 0.8s;
        }

        .dancing-book:nth-child(1) .book-glow {
          animation-delay: 0s;
        }

        .dancing-book:nth-child(2) .book-glow {
          animation-delay: 0.4s;
        }

        .dancing-book:nth-child(3) .book-glow {
          animation-delay: 0.8s;
        }

        @keyframes megaDance {
          0%, 100% { 
            transform: translateY(0) rotate(0deg) scale(1); 
          }
          15% { 
            transform: translateY(-30px) rotate(-12deg) scale(1.15); 
          }
          30% { 
            transform: translateY(15px) rotate(8deg) scale(0.9); 
          }
          45% { 
            transform: translateY(-20px) rotate(-6deg) scale(1.1); 
          }
          60% { 
            transform: translateY(10px) rotate(4deg) scale(0.95); 
          }
          75% { 
            transform: translateY(-15px) rotate(-3deg) scale(1.05); 
          }
          90% { 
            transform: translateY(5px) rotate(2deg) scale(0.98); 
          }
        }

        @keyframes glowPulse {
          0%, 100% { 
            transform: translate(-50%, -50%) scale(1); 
            opacity: 0.6; 
          }
          50% { 
            transform: translate(-50%, -50%) scale(1.3); 
            opacity: 1; 
          }
        }

        @media (max-width: 768px) {
          .books-container {
            gap: 1.5rem;
          }
          
          .dancing-book {
            font-size: 3.5rem;
          }

          .main-title {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}