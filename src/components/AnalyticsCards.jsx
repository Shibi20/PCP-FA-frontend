const AnalyticsCards = ({ analytics }) => {
  if (!analytics) return null;

  const cards = [
    ['Students', analytics.totalStudents],
    ['Companies', analytics.totalCompanies],
    ['Drives', analytics.totalDrives],
    ['Applications', analytics.totalApplications],
    ['Interview Rounds', analytics.totalRounds],
    ['Selected', analytics.selectedApplications],
    ['Selection Rate', `${analytics.selectionRate}%`]
  ];

  return (
    <div className="stats-grid">
      {cards.map(([label, value]) => (
        <article className="stat" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </div>
  );
};

export default AnalyticsCards;
