import { useEffect, useRef, useState, useCallback } from 'react';
import './App.css';

interface LyricWord {
  time: number;
  text: string;
}

// Lyrics broken down word by word with approximate timings
const lyrics: LyricWord[] = [
  // [00:15.43] I wanna rock right now
  { time: 15.43, text: 'I' },
  { time: 15.63, text: 'wanna' },
  { time: 15.93, text: 'rock' },
  { time: 16.23, text: 'right' },
  { time: 16.53, text: 'now' },

  // [00:16.88] I want I wanna rock right now
  { time: 16.88, text: 'I' },
  { time: 17.08, text: 'want' },
  { time: 17.38, text: 'I' },
  { time: 17.58, text: 'wanna' },
  { time: 17.88, text: 'rock' },
  { time: 18.18, text: 'right' },
  { time: 18.43, text: 'now' },

  // [00:18.73] I want I wanna rock right now
  { time: 18.73, text: 'I' },
  { time: 18.93, text: 'want' },
  { time: 19.23, text: 'I' },
  { time: 19.43, text: 'wanna' },
  { time: 19.73, text: 'rock' },
  { time: 20.03, text: 'right' },
  { time: 20.28, text: 'now' },

  // [00:20.58] Now now rock right now
  { time: 20.58, text: 'Now' },
  { time: 20.88, text: 'now' },
  { time: 21.18, text: 'rock' },
  { time: 21.58, text: 'right' },
  { time: 21.98, text: 'now' },

  // [00:22.63] I want I wanna rock right now
  { time: 22.63, text: 'I' },
  { time: 22.83, text: 'want' },
  { time: 23.13, text: 'I' },
  { time: 23.33, text: 'wanna' },
  { time: 23.63, text: 'rock' },
  { time: 23.93, text: 'right' },
  { time: 24.08, text: 'now' },

  // [00:24.28] I want I wanna rock right now
  { time: 24.28, text: 'I' },
  { time: 24.48, text: 'want' },
  { time: 24.78, text: 'I' },
  { time: 24.98, text: 'wanna' },
  { time: 25.28, text: 'rock' },
  { time: 25.58, text: 'right' },
  { time: 25.88, text: 'now' },

  // [00:30.97] I wanna dance I wanna dance in the light
  { time: 30.97, text: 'I' },
  { time: 31.17, text: 'wanna' },
  { time: 31.57, text: 'dance' },
  { time: 32.07, text: 'I' },
  { time: 32.27, text: 'wanna' },
  { time: 32.67, text: 'dance' },
  { time: 33.17, text: 'in' },
  { time: 33.47, text: 'the' },
  { time: 33.77, text: 'light' },

  // [00:34.62] I wanna rock I wanna rock that body
  { time: 34.62, text: 'I' },
  { time: 34.82, text: 'wanna' },
  { time: 35.22, text: 'rock' },
  { time: 35.72, text: 'I' },
  { time: 35.92, text: 'wanna' },
  { time: 36.32, text: 'rock' },
  { time: 36.72, text: 'yu' },
  { time: 37.12, text: 'body' },

  // [00:38.62] I wanna go I wanna go for a ride
  { time: 38.62, text: 'I' },
  { time: 38.82, text: 'wanna' },
  { time: 39.22, text: 'go' },
  { time: 39.72, text: 'I' },
  { time: 39.92, text: 'wanna' },
  { time: 40.32, text: 'go' },
  { time: 40.72, text: 'for' },
  { time: 41.02, text: 'a' },
  { time: 41.32, text: 'ride' },

  // [00:42.26] Up in the music & rock that body right
  { time: 42.26, text: 'Up' },
  { time: 42.56, text: 'in' },
  { time: 42.76, text: 'the' },
  { time: 43.06, text: 'music' },
  { time: 43.56, text: '&' },
  { time: 43.86, text: 'rock' },
  { time: 44.26, text: 'yu' },
  { time: 44.56, text: 'body' },
  { time: 45.06, text: 'right' },

  // [00:46.02] Rock that body come on come on rock that body
  { time: 46.02, text: 'Rock' },
  { time: 46.32, text: 'that' },
  { time: 46.52, text: 'body' },
  { time: 46.92, text: 'come on' },
  { time: 47.32, text: 'come on' },
  { time: 47.72, text: 'rock' },
  { time: 48.02, text: 'that' },
  { time: 48.32, text: 'body' },

  // [00:48.62] Rock that body come on come on (Rock your body)
  { time: 48.62, text: 'Rock' },
  { time: 48.92, text: 'that' },
  { time: 49.12, text: 'body' },
  { time: 49.52, text: 'come on' },
  { time: 49.92, text: 'come on' },
  { time: 50.52, text: 'Rock' },
  { time: 50.92, text: 'your' },
  { time: 51.32, text: 'body' },

  // [00:53.42] Rock that body come on come on rock that body
  { time: 53.42, text: 'Rock' },
  { time: 53.72, text: 'that' },
  { time: 53.92, text: 'body' },
  { time: 54.32, text: 'come on' },
  { time: 54.72, text: 'come on' },
  { time: 55.12, text: 'rock' },
  { time: 55.42, text: 'that' },
  { time: 55.72, text: 'body' },

  // [00:56.27] Rock that body
  { time: 56.27, text: 'Rock' },
  { time: 56.57, text: 'that' },
  { time: 56.77, text: 'body' },

  // [00:57.07] Rock that body come on come on rock that body
  { time: 57.07, text: 'Rock' },
  { time: 57.37, text: 'that' },
  { time: 57.57, text: 'body' },
  { time: 57.97, text: 'come on' },
  { time: 58.37, text: 'come on' },
  { time: 58.77, text: 'rock' },
  { time: 59.07, text: 'that' },
  { time: 59.37, text: 'body' },

  // [01:00.92] Let me see that body rock
  { time: 60.92, text: 'Let' },
  { time: 61.12, text: 'me' },
  { time: 61.32, text: 'see' },
  { time: 61.52, text: 'that' },
  { time: 61.72, text: 'body' },
  { time: 62.02, text: 'rock' },

  // [01:02.27] Shakin it from the bottom to the top
  { time: 62.27, text: "Shakin'" },
  { time: 62.57, text: 'it' },
  { time: 62.77, text: 'from' },
  { time: 63.07, text: 'the' },
  { time: 63.27, text: 'bottom' },
  { time: 63.57, text: 'to' },
  { time: 63.77, text: 'the' },
  { time: 63.97, text: 'top' },

  // [01:04.17] Freak to what the DJ drop
  { time: 64.17, text: 'Freak' },
  { time: 64.47, text: 'to' },
  { time: 64.67, text: 'what' },
  { time: 64.87, text: 'the' },
  { time: 65.07, text: 'DJ' },
  { time: 65.47, text: 'drop' },

  // [01:06.27] We be the ones to make it hot
  { time: 66.27, text: 'We' },
  { time: 66.47, text: 'be' },
  { time: 66.67, text: 'the' },
  { time: 66.87, text: 'ones' },
  { time: 67.17, text: 'to' },
  { time: 67.37, text: 'make' },
  { time: 67.57, text: 'it' },
  { time: 67.87, text: 'hot' },

  // [01:08.87] Electric shock energy like a million watts
  { time: 68.87, text: 'Electric' },
  { time: 69.27, text: 'shock' },
  { time: 69.67, text: 'energy' },
  { time: 70.17, text: 'like' },
  { time: 70.47, text: 'a' },
  { time: 70.67, text: 'million' },
  { time: 71.17, text: 'watts' },

  // [01:11.87] Bass be booming the speakers pop
  { time: 71.87, text: 'Bass' },
  { time: 72.17, text: 'be' },
  { time: 72.47, text: 'booming' },
  { time: 73.07, text: 'the' },
  { time: 73.37, text: 'speakers' },
  { time: 73.87, text: 'pop' },

  // [01:14.87] Galactic go and miss the spot
  { time: 74.87, text: 'Galactic' },
  { time: 75.37, text: 'go' },
  { time: 75.67, text: 'and' },
  { time: 75.97, text: 'miss' },
  { time: 76.27, text: 'the' },
  { time: 76.57, text: 'spot' },

  // [01:17.87] We bumpin in your parking lot
  { time: 77.87, text: 'We' },
  { time: 78.17, text: "bumpin'" },
  { time: 78.57, text: 'in' },
  { time: 78.87, text: 'your' },
  { time: 79.17, text: 'parking' },
  { time: 79.57, text: 'lot' },
];

// Neon color palette for word effects
const neonColors = [
  '#ff006e',
  '#ff5400',
  '#ffbe0b',
  '#06d6a0',
  '#118ab2',
  '#8338ec',
  '#e500ff',
  '#00f5d4',
  '#f72585',
  '#4cc9f0',
];

function getRandomColor(): string {
  return neonColors[Math.floor(Math.random() * neonColors.length)];
}

// Particle component for word explosions
interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  angle: number;
  speed: number;
}

function App() {
  const [started, setStarted] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [lyricsEnded, setLyricsEnded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const animFrameRef = useRef<number>(0);
  const particleIdRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const spawnParticles = useCallback((x: number, y: number) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 8; i++) {
      newParticles.push({
        id: particleIdRef.current++,
        x,
        y,
        color: getRandomColor(),
        size: Math.random() * 6 + 2,
        angle: (Math.PI * 2 * i) / 8 + Math.random() * 0.5,
        speed: Math.random() * 3 + 2,
      });
    }
    setParticles((prev) => [...prev.slice(-40), ...newParticles]);
  }, []);

  const startExperience = useCallback(() => {
    if (started) return;
    setStarted(true);
    const audio = new Audio('/sound.mp3');
    audioRef.current = audio;
    audio.play();

    const lastLyricTime = lyrics[lyrics.length - 1].time;

    const tick = () => {
      if (!audio.paused && !audio.ended) {
        const t = audio.currentTime;

        // Check if lyrics are done (1.5s after last word)
        if (t > lastLyricTime + 1.5) {
          setLyricsEnded(true);
        }

        // Find current word index
        let idx = -1;
        for (let i = lyrics.length - 1; i >= 0; i--) {
          if (t >= lyrics[i].time) {
            idx = i;
            break;
          }
        }
        setCurrentWordIndex((prev) => {
          if (idx !== prev && idx >= 0) {
            // Spawn particles at random position near center
            const cx = window.innerWidth / 2 + (Math.random() - 0.5) * 200;
            const cy = window.innerHeight / 2 + (Math.random() - 0.5) * 100;
            spawnParticles(cx, cy);
          }
          return idx;
        });
      }
      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
  }, [started, spawnParticles]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  // Remove old particles
  useEffect(() => {
    if (particles.length === 0) return;
    const timer = setTimeout(() => {
      setParticles((prev) => prev.slice(Math.min(8, prev.length)));
    }, 600);
    return () => clearTimeout(timer);
  }, [particles]);

  const currentWord = currentWordIndex >= 0 ? lyrics[currentWordIndex] : null;
  const wordColor = currentWord ? getRandomColor() : '#fff';

  return (
    <div className="app" ref={containerRef} onClick={startExperience}>
      {/* Background glow effect */}
      <div
        className="bg-glow"
        style={{
          opacity: currentWord ? 0.3 : 0,
          background: `radial-gradient(ellipse at center, ${wordColor}33 0%, transparent 70%)`,
        }}
      />

      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            '--angle': `${p.angle}rad`,
            '--speed': `${p.speed * 30}px`,
          } as React.CSSProperties}
        />
      ))}

      {/* Intro screen */}
      {!started && (
        <div className="intro">
          <div className="intro-icon">🎵</div>
          <h1 className="intro-title">ROCK THAT BODY</h1>
          <p className="intro-sub">click anywhere to start</p>
          <div className="pulse-ring" />
        </div>
      )}

      {/* Main word display */}
      {started && currentWord && !lyricsEnded && (
        <div className="word-container" key={currentWordIndex}>
          <span
            className="word"
            style={{
              color: wordColor,
              textShadow: `0 0 20px ${wordColor}, 0 0 40px ${wordColor}80, 0 0 80px ${wordColor}40`,
            }}
          >
            {currentWord.text}
          </span>
        </div>
      )}

      {/* Waiting state (before lyrics start) */}
      {started && !currentWord && !lyricsEnded && (
        <div className="waiting">
          <div className="equalizer">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="eq-bar" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
      )}

      {/* Music playing animation (after lyrics end) */}
      {started && lyricsEnded && (
        <div className="outro fade-in">
          <div className="equalizer equalizer-big">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className="eq-bar eq-bar-big"
                style={{
                  animationDelay: `${i * 0.08}s`,
                  background: `linear-gradient(to top, ${neonColors[i % neonColors.length]}, ${neonColors[(i + 3) % neonColors.length]})`,
                }}
              />
            ))}
          </div>
          <p className="outro-text">♫ ♪ ♫</p>
        </div>
      )}

      {/* Bottom scanline effect */}
      <div className="scanline" />
    </div>
  );
}

export default App;
