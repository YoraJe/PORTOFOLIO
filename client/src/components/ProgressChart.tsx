import { motion } from 'framer-motion';

interface ProgressData {
  label: string;
  value: number;
  color: string;
  maxValue?: number;
}

interface ProgressChartProps {
  data: ProgressData[];
  title?: string;
}

export default function ProgressChart({ data, title }: ProgressChartProps) {
  const maxValue = Math.max(...data.map((d) => d.maxValue || 100));

  return (
    <motion.div
      className="w-full bg-card rounded-lg p-6 border border-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {title && (
        <h3 className="text-lg font-display font-bold text-foreground mb-6">
          {title}
        </h3>
      )}

      <div className="space-y-6">
        {data.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-foreground">
                {item.label}
              </span>
              <span className="text-sm font-bold" style={{ color: item.color }}>
                {item.value}%
              </span>
            </div>

            {/* Progress bar background */}
            <div className="w-full h-2 bg-background rounded-full overflow-hidden">
              {/* Animated progress bar */}
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
                initial={{ width: 0 }}
                whileInView={{ width: `${(item.value / (item.maxValue || 100)) * 100}%` }}
                transition={{ duration: 1, delay: index * 0.1 + 0.2 }}
                viewport={{ once: true }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
