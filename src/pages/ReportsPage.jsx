import { useEffect } from 'react';
import { usePlacement } from '../context/PlacementContext.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

const ReportsPage = () => {
  const { reports, loading, error, loadReportAnalytics } = usePlacement();

  useEffect(() => {
    loadReportAnalytics();
  }, []);

  if (loading && (!reports || (!reports.departments.length && !reports.companies.length))) {
    return (
      <main className="page">
        <h1>Recruitment Reports</h1>
        <Loader />
      </main>
    );
  }

  const { placements, departments, companies } = reports || { placements: null, departments: [], companies: [] };

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <h1>Recruitment Reports & Aggregations</h1>
          <p>Explore department placement rates and company recruitment metrics.</p>
        </div>
      </div>

      <ErrorMessage message={error} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px', marginTop: '20px' }}>
        {/* Department Analytics */}
        <section className="panel" style={{ maxWidth: '100%' }}>
          <h2>Department-wise Placement Percentage</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Total Students</th>
                  <th>Selected Students</th>
                  <th>Placement Rate</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((dept, index) => (
                  <tr key={dept.department || index}>
                    <td><strong>{String(dept.department).toUpperCase()}</strong></td>
                    <td>{dept.totalStudents}</td>
                    <td>{dept.selectedStudents}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontWeight: 'bold' }}>{dept.placementRate}%</span>
                        <div style={{
                          flex: 1,
                          height: '8px',
                          background: '#e2e8f0',
                          borderRadius: '4px',
                          overflow: 'hidden',
                          maxWidth: '120px'
                        }}>
                          <div style={{
                            width: `${dept.placementRate}%`,
                            height: '100%',
                            background: '#0f766e'
                          }} />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
                {departments.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty">No department analytics found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Company Analytics */}
        <section className="panel" style={{ maxWidth: '100%' }}>
          <h2>Company Recruitment Performance</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Students Hired / Selected</th>
                  <th>Highest Package (LPA)</th>
                  <th>Drives Hosted</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((comp, index) => (
                  <tr key={comp.company || index}>
                    <td><strong>{comp.company}</strong></td>
                    <td>{comp.selectedStudents}</td>
                    <td><strong>{comp.highestPackage ? `${comp.highestPackage} LPA` : 'N/A'}</strong></td>
                    <td>{comp.driveCount}</td>
                  </tr>
                ))}
                {companies.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty">No company performance analytics found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ReportsPage;
