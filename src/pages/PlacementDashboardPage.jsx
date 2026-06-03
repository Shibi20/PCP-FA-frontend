import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { usePlacement } from '../context/PlacementContext.jsx';
import AnalyticsCards from '../components/AnalyticsCards.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import StudentDashboard from '../components/StudentDashboard.jsx';
import InterviewScheduleForm from '../components/InterviewScheduleForm.jsx';

const PlacementDashboardPage = () => {
  const { user } = useAuth();
  const {
    analytics,
    syncResult,
    loading,
    error,
    loadAnalytics,
    syncDataset,
    loadResource,
    drives = [],
    applications = [],
    rounds = []
  } = usePlacement();

  useEffect(() => {
    if (user && user.role !== 'student') {
      loadAnalytics();
      loadResource('drives', { status: 'open', limit: 5 });
      loadResource('applications', { status: 'shortlisted', limit: 5 });
      loadResource('rounds', { limit: 5 });
    }
  }, [user]);

  if (user?.role === 'student') {
    return (
      <main className="page">
        <h1 style={{ marginBottom: '4px' }}>Student Placement Portal</h1>
        <p style={{ color: '#64748b', marginBottom: '20px' }}>Apply for open recruitment drives and track your status.</p>
        <StudentDashboard />
      </main>
    );
  }

  const handleScheduleSuccess = () => {
    loadResource('rounds', { limit: 5 });
  };

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <h1>Placement Officer Dashboard</h1>
          <p>Overview of analytics, upcoming drives, shortlisted candidates, and schedules.</p>
        </div>
        <button data-testid="sync-btn" type="button" onClick={syncDataset}>Sync Dataset</button>
      </div>

      {loading && <Loader />}
      <ErrorMessage message={error} />
      {syncResult && (
        <p className="notice" style={{ color: '#0f766e', fontWeight: 'bold' }}>
          Sync completed: Fetched {syncResult.totalFetched}, inserted {syncResult.inserted}, duplicates {syncResult.duplicates}, rejected {syncResult.rejected}.
        </p>
      )}

      <AnalyticsCards analytics={analytics} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px', marginTop: '24px' }}>
        {/* Column 1: Drives and Shortlists */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Upcoming Drives */}
          <section className="panel" style={{ maxWidth: '100%' }}>
            <h2>Upcoming Drives</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Deadline</th>
                  </tr>
                </thead>
                <tbody>
                  {drives.slice(0, 5).map((drive) => (
                    <tr key={drive._id}>
                      <td><strong>{drive.companyName}</strong></td>
                      <td>{drive.role}</td>
                      <td>{drive.registrationDeadline ? new Date(drive.registrationDeadline).toLocaleDateString() : 'N/A'}</td>
                    </tr>
                  ))}
                  {drives.length === 0 && (
                    <tr>
                      <td colSpan="3" className="empty">No active drives found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Shortlisted Students */}
          <section className="panel" style={{ maxWidth: '100%' }}>
            <h2>Shortlisted Students</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Reg No.</th>
                    <th>Company</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.slice(0, 5).map((app) => (
                    <tr key={app._id}>
                      <td><strong>{app.studentRegisterNumber}</strong></td>
                      <td>{app.companyName}</td>
                      <td>{app.role}</td>
                    </tr>
                  ))}
                  {applications.length === 0 && (
                    <tr>
                      <td colSpan="3" className="empty">No shortlisted candidates found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

        </div>

        {/* Column 2: Recent Interviews & Scheduling */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Recent Interviews */}
          <section className="panel" style={{ maxWidth: '100%' }}>
            <h2>Recent Interviews (Rounds)</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Round</th>
                    <th>Scheduled</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {rounds.slice(0, 5).map((r) => (
                    <tr key={r._id}>
                      <td><strong>{r.studentRegisterNumber || 'N/A'}</strong></td>
                      <td>{r.roundName || r.round}</td>
                      <td>{r.scheduledAt ? new Date(r.scheduledAt).toLocaleString() : 'N/A'}</td>
                      <td>
                        <span className={`badge ${r.result}`} style={{
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontWeight: 'bold',
                          color: '#fff',
                          backgroundColor: r.result === 'pass' ? '#16a34a' : r.result === 'fail' ? '#dc2626' : '#ca8a04'
                        }}>
                          {r.result}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {rounds.length === 0 && (
                    <tr>
                      <td colSpan="4" className="empty">No interview rounds scheduled yet</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Schedule Interview Form */}
          <InterviewScheduleForm onScheduleSuccess={handleScheduleSuccess} />

        </div>
      </div>
    </main>
  );
};

export default PlacementDashboardPage;
