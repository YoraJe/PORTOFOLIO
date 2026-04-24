import { motion } from 'framer-motion';
import { Download, FileText, FileJson } from 'lucide-react';
import { generatePDFReport, generateCSVReport } from '@/utils/pdfExport';

interface ExportReportProps {
  logs: Record<string, any>;
  isEditable?: boolean;
}

export default function ExportReport({ logs, isEditable = false }: ExportReportProps) {
  const hasLogs = Object.keys(logs).length > 0;

  const handleExportPDF = () => {
    if (hasLogs) {
      generatePDFReport(logs, `internship-report-${new Date().toISOString().split('T')[0]}.html`);
    }
  };

  const handleExportCSV = () => {
    if (hasLogs) {
      generateCSVReport(logs, `internship-report-${new Date().toISOString().split('T')[0]}.csv`);
    }
  };

  if (!isEditable || !hasLogs) {
    return null;
  }

  return (
    <motion.div
      className="w-full bg-card rounded-lg p-6 border border-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h3 className="text-lg font-display font-bold text-foreground mb-4">
        Export Report
      </h3>

      <p className="text-sm text-foreground/70 mb-6">
        Download your internship logs in your preferred format. Perfect for sharing with mentors or supervisors.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* PDF Export */}
        <motion.button
          onClick={handleExportPDF}
          className="flex items-center justify-center gap-3 px-4 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FileText size={20} />
          Export as HTML/PDF
        </motion.button>

        {/* CSV Export */}
        <motion.button
          onClick={handleExportCSV}
          className="flex items-center justify-center gap-3 px-4 py-3 bg-background border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent/5 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FileJson size={20} />
          Export as CSV
        </motion.button>
      </div>

      <div className="mt-4 p-3 bg-background rounded-lg border border-border">
        <p className="text-xs text-foreground/60">
          <strong>Tip:</strong> Export your reports regularly to keep backups and track your progress over time.
        </p>
      </div>
    </motion.div>
  );
}
