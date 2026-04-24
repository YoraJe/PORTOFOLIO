import { motion } from 'framer-motion';

interface Skill {
  name: string;
  level: number; // 0-100
}

interface SkillRadarProps {
  skills: Skill[];
  size?: number;
}

export default function SkillRadar({ skills, size = 300 }: SkillRadarProps) {
  const radius = size / 2;
  const center = radius;
  const maxLevel = 100;
  const levels = 5;
  const angleSlice = (Math.PI * 2) / skills.length;

  const getCoordinates = (index: number, level: number) => {
    const angle = angleSlice * index - Math.PI / 2;
    const r = (level / maxLevel) * (radius - 40);
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const getGridCoordinates = (level: number, index: number) => {
    const angle = angleSlice * index - Math.PI / 2;
    const r = (level / levels) * (radius - 40);
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const getLabelCoordinates = (index: number) => {
    const angle = angleSlice * index - Math.PI / 2;
    const r = radius - 20;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Generate grid lines
  const gridLines = Array.from({ length: levels }, (_, i) => {
    const points = skills
      .map((_, skillIndex) => getGridCoordinates(i + 1, skillIndex))
      .map((coord) => `${coord.x},${coord.y}`)
      .join(' ');
    return points;
  });

  // Generate skill polygon
  const skillPoints = skills
    .map((skill, index) => getCoordinates(index, skill.level))
    .map((coord) => `${coord.x},${coord.y}`)
    .join(' ');

  return (
    <motion.div
      className="flex justify-center items-center"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <svg width={size} height={size} className="drop-shadow-lg">
        {/* Grid circles */}
        {Array.from({ length: levels }, (_, i) => {
          const r = ((i + 1) / levels) * (radius - 40);
          return (
            <circle
              key={`grid-${i}`}
              cx={center}
              cy={center}
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-foreground/10"
            />
          );
        })}

        {/* Grid lines */}
        {skills.map((_, index) => {
          const angle = angleSlice * index - Math.PI / 2;
          const x2 = center + (radius - 40) * Math.cos(angle);
          const y2 = center + (radius - 40) * Math.sin(angle);
          return (
            <line
              key={`line-${index}`}
              x1={center}
              y1={center}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1"
              className="text-foreground/10"
            />
          );
        })}

        {/* Skill polygon */}
        <motion.polygon
          points={skillPoints}
          fill="url(#skillGradient)"
          fillOpacity="0.3"
          stroke="currentColor"
          strokeWidth="2"
          className="text-accent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" className="text-accent" stopOpacity="0.6" />
            <stop offset="100%" stopColor="currentColor" className="text-accent" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Skill points and labels */}
        {skills.map((skill, index) => {
          const coord = getCoordinates(index, skill.level);
          const labelCoord = getLabelCoordinates(index);

          return (
            <g key={`skill-${index}`}>
              {/* Point */}
              <motion.circle
                cx={coord.x}
                cy={coord.y}
                r="5"
                fill="currentColor"
                className="text-accent"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
                viewport={{ once: true }}
              />

              {/* Label */}
              <motion.text
                x={labelCoord.x}
                y={labelCoord.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-semibold fill-foreground"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                viewport={{ once: true }}
              >
                {skill.name}
              </motion.text>

              {/* Level indicator */}
              <motion.text
                x={coord.x}
                y={coord.y - 12}
                textAnchor="middle"
                className="text-xs font-bold fill-accent"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
                viewport={{ once: true }}
              >
                {skill.level}%
              </motion.text>
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}
