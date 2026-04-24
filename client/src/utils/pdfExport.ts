interface DailyLog {
  date: string;
  attended: boolean;
  reason?: string;
  notes?: string;
  obstacles?: boolean;
  obstacleDetails?: string;
  tasks?: Array<{
    id: string;
    title: string;
    completed: boolean;
    priority: 'low' | 'medium' | 'high';
  }>;
  media: Array<{
    type: 'image' | 'video';
    url: string;
    name: string;
  }>;
}

export function generatePDFReport(logs: Record<string, DailyLog>, filename: string = 'internship-report.pdf') {
  // Create HTML content for PDF
  const sortedLogs = Object.values(logs).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Internship Report</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          margin: 0;
          padding: 20px;
          background: white;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 3px solid #007bff;
          padding-bottom: 20px;
        }
        .header h1 {
          margin: 0;
          color: #007bff;
        }
        .header p {
          margin: 5px 0;
          color: #666;
        }
        .summary {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 5px;
          margin-bottom: 20px;
        }
        .summary-item {
          display: inline-block;
          margin-right: 30px;
        }
        .summary-item strong {
          color: #007bff;
        }
        .log-entry {
          page-break-inside: avoid;
          margin-bottom: 20px;
          border: 1px solid #ddd;
          padding: 15px;
          border-radius: 5px;
        }
        .log-date {
          font-size: 18px;
          font-weight: bold;
          color: #007bff;
          margin-bottom: 10px;
        }
        .log-status {
          display: inline-block;
          padding: 5px 10px;
          border-radius: 3px;
          margin-right: 10px;
          font-size: 12px;
          font-weight: bold;
        }
        .attended {
          background: #d4edda;
          color: #155724;
        }
        .absent {
          background: #f8d7da;
          color: #721c24;
        }
        .obstacle {
          background: #fff3cd;
          color: #856404;
        }
        .log-section {
          margin: 10px 0;
        }
        .log-section-title {
          font-weight: bold;
          color: #333;
          margin-top: 10px;
        }
        .task-list {
          margin: 10px 0 10px 20px;
        }
        .task-item {
          margin: 5px 0;
          padding: 5px;
          background: #f8f9fa;
          border-left: 3px solid #007bff;
          padding-left: 10px;
        }
        .task-completed {
          text-decoration: line-through;
          color: #999;
        }
        .priority-high {
          color: #dc3545;
          font-weight: bold;
        }
        .priority-medium {
          color: #ffc107;
          font-weight: bold;
        }
        .priority-low {
          color: #17a2b8;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #ddd;
          text-align: center;
          color: #666;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Internship Report</h1>
        <p>Generated on ${new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}</p>
      </div>
  `;

  // Add summary
  const totalDays = sortedLogs.length;
  const attendedDays = sortedLogs.filter((l) => l.attended).length;
  const absentDays = sortedLogs.filter((l) => !l.attended).length;
  const obstacleDays = sortedLogs.filter((l) => l.obstacles).length;
  const totalTasks = sortedLogs.reduce((sum, l) => sum + (l.tasks?.length || 0), 0);
  const completedTasks = sortedLogs.reduce(
    (sum, l) => sum + (l.tasks?.filter((t) => t.completed).length || 0),
    0
  );

  htmlContent += `
    <div class="summary">
      <div class="summary-item"><strong>Total Days Logged:</strong> ${totalDays}</div>
      <div class="summary-item"><strong>Days Attended:</strong> ${attendedDays}</div>
      <div class="summary-item"><strong>Days Absent:</strong> ${absentDays}</div>
      <div class="summary-item"><strong>Days with Obstacles:</strong> ${obstacleDays}</div>
      <div class="summary-item"><strong>Tasks Completed:</strong> ${completedTasks}/${totalTasks}</div>
    </div>
  `;

  // Add log entries
  sortedLogs.forEach((log) => {
    htmlContent += `
      <div class="log-entry">
        <div class="log-date">${new Date(log.date).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}</div>
        
        <div>
          <span class="log-status ${log.attended ? 'attended' : 'absent'}">
            ${log.attended ? '✓ Attended' : '✗ Absent'}
          </span>
          ${log.obstacles ? '<span class="log-status obstacle">⚠ Obstacles</span>' : ''}
        </div>
    `;

    if (log.reason) {
      htmlContent += `
        <div class="log-section">
          <div class="log-section-title">Reason for Absence:</div>
          <p>${log.reason}</p>
        </div>
      `;
    }

    if (log.tasks && log.tasks.length > 0) {
      htmlContent += `
        <div class="log-section">
          <div class="log-section-title">Tasks:</div>
          <div class="task-list">
      `;
      log.tasks.forEach((task) => {
        htmlContent += `
          <div class="task-item ${task.completed ? 'task-completed' : ''}">
            ${task.completed ? '✓' : '○'} 
            <span class="priority-${task.priority}">${task.priority.toUpperCase()}</span>
            ${task.title}
          </div>
        `;
      });
      htmlContent += `
          </div>
        </div>
      `;
    }

    if (log.notes) {
      htmlContent += `
        <div class="log-section">
          <div class="log-section-title">Daily Notes:</div>
          <p>${log.notes.replace(/\n/g, '<br>')}</p>
        </div>
      `;
    }

    if (log.obstacles && log.obstacleDetails) {
      htmlContent += `
        <div class="log-section">
          <div class="log-section-title">Challenges:</div>
          <p>${log.obstacleDetails.replace(/\n/g, '<br>')}</p>
        </div>
      `;
    }

    htmlContent += `</div>`;
  });

  htmlContent += `
    <div class="footer">
      <p>This report was automatically generated from your internship tracker.</p>
    </div>
    </body>
    </html>
  `;

  // Create blob and download
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateCSVReport(logs: Record<string, DailyLog>, filename: string = 'internship-report.csv') {
  const sortedLogs = Object.values(logs).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  let csvContent = 'Date,Status,Obstacles,Tasks Completed,Notes\n';

  sortedLogs.forEach((log) => {
    const date = new Date(log.date).toLocaleDateString();
    const status = log.attended ? 'Attended' : 'Absent';
    const obstacles = log.obstacles ? 'Yes' : 'No';
    const tasksCompleted = log.tasks
      ? `${log.tasks.filter((t) => t.completed).length}/${log.tasks.length}`
      : '0/0';
    const notes = (log.notes || '').replace(/"/g, '""').replace(/\n/g, ' ');

    csvContent += `"${date}","${status}","${obstacles}","${tasksCompleted}","${notes}"\n`;
  });

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
