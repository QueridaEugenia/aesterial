import styles from "./HeroAnimation.module.css";

const ARC_PATH = "M -60 700 A 1300 1000 0 0 1 1500 700";
const BODY_PATH = `${ARC_PATH} L 1500 1400 L -60 1400 Z`;

const NODES = [
  { x: 420, y: 527 },
  { x: 570, y: 506.7 },
  { x: 720, y: 500 },
  { x: 870, y: 506.7 },
  { x: 1020, y: 527 },
];

const LINKS = [
  "M 420 527 Q 495 483 570 506.7",
  "M 570 506.7 Q 645 466 720 500",
  "M 720 500 Q 795 466 870 506.7",
  "M 870 506.7 Q 945 483 1020 527",
];

export function HeroAnimation() {
  return (
    <div aria-hidden="true" className={styles.root}>
      <div className={styles.sky} />
      <div className={styles.stars} />
      <div className={styles.atmosphere} />
      <svg
        className={styles.scene}
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMax slice"
        focusable="false"
      >
        <defs>
          <radialGradient id="aesterial-hero-bloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#dff2ff" stopOpacity="0.42" />
            <stop offset="22%" stopColor="#89ceff" stopOpacity="0.16" />
            <stop offset="58%" stopColor="#89ceff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#89ceff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="aesterial-hero-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#89ceff" stopOpacity="0.08" />
            <stop offset="22%" stopColor="#89ceff" stopOpacity="0.45" />
            <stop offset="42%" stopColor="#c9e6ff" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#f4fbff" stopOpacity="1" />
            <stop offset="58%" stopColor="#c9e6ff" stopOpacity="0.85" />
            <stop offset="78%" stopColor="#89ceff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#89ceff" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient
            id="aesterial-hero-body"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="500"
            x2="0"
            y2="600"
          >
            <stop offset="0%" stopColor="#0a2440" />
            <stop offset="15%" stopColor="#061a30" />
            <stop offset="45%" stopColor="#030f20" />
            <stop offset="85%" stopColor="#010318" />
            <stop offset="100%" stopColor="#010318" />
          </linearGradient>
          <radialGradient id="aesterial-hero-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f4fbff" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#c9e6ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#89ceff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse
          className={styles.beam}
          cx="720"
          cy="500"
          rx="84"
          ry="260"
          fill="url(#aesterial-hero-bloom)"
        />

        <path
          d={ARC_PATH}
          fill="none"
          stroke="url(#aesterial-hero-rim)"
          strokeWidth="46"
          opacity="0.1"
        />
        <path d={BODY_PATH} fill="url(#aesterial-hero-body)" />

        <path
          d={ARC_PATH}
          fill="none"
          stroke="url(#aesterial-hero-rim)"
          strokeWidth="9"
          opacity="0.2"
        />
        <path
          d={ARC_PATH}
          fill="none"
          stroke="url(#aesterial-hero-rim)"
          strokeWidth="3.5"
          opacity="0.4"
        />
        <path
          className={styles.rimLine}
          d={ARC_PATH}
          fill="none"
          stroke="url(#aesterial-hero-rim)"
          strokeWidth="1.4"
        />

        <path
          className={styles.flowGlow}
          pathLength={100}
          d={ARC_PATH}
          fill="none"
          stroke="#89ceff"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="3 97"
        />
        <path
          className={styles.flow}
          pathLength={100}
          d={ARC_PATH}
          fill="none"
          stroke="#eaf7ff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="3 97"
        />
        <path
          className={`${styles.flowGlow} ${styles.flowDelayed}`}
          pathLength={100}
          d={ARC_PATH}
          fill="none"
          stroke="#89ceff"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="3 97"
        />
        <path
          className={`${styles.flow} ${styles.flowDelayed}`}
          pathLength={100}
          d={ARC_PATH}
          fill="none"
          stroke="#eaf7ff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="3 97"
        />

        <g fill="none" stroke="#89ceff" strokeWidth="1" opacity="0.6">
          {LINKS.map((d) => (
            <path key={d} className={styles.link} d={d} />
          ))}
        </g>

        <g>
          {NODES.map((node, index) => (
            <g key={`${node.x}-${node.y}`}>
              <circle
                className={styles.nodeHalo}
                cx={node.x}
                cy={node.y}
                r="8"
                fill="#89ceff"
                style={{ animationDelay: `${index * 0.9}s` }}
              />
              <circle
                className={styles.nodeCore}
                cx={node.x}
                cy={node.y}
                r="2.2"
                fill="#dff2ff"
              />
            </g>
          ))}
        </g>

        <ellipse
          className={styles.core}
          cx="720"
          cy="500"
          rx="58"
          ry="13"
          fill="url(#aesterial-hero-core)"
        />
        <circle
          className={styles.spark}
          cx="720"
          cy="500"
          r="2.6"
          fill="#f4fbff"
        />
      </svg>
    </div>
  );
}
