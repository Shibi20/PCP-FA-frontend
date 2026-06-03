import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { usePlacement } from '../context/PlacementContext.jsx';
import Loader from './Loader.jsx';
import ErrorMessage from './ErrorMessage.jsx';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { items, pagination, loading, error, loadResource, saveResource } = usePlacement();
  const [studentProfile, setStudentProfile] = useState(null);
  const [drivesList, setDrivesList] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchStudentData = async () => {
    try {
      // 1. Fetch student profile by email
      const studentRes = await loadResource('students', { email: user?.email });
      const profile = studentRes?.items?.[0] || null;
      setStudentProfile(profile);

      if (profile) {
        // 2. Fetch all applications for this student
        const appRes = await loadResource('applications', { studentRegisterNumber: profile.registerNumber });
        setMyApplications(appRes?.items || []);

        // 3. Fetch open drives
        const driveRes = await loadResource('drives', { status: 'open' });
        setDrivesList(driveRes?.items || []);
      }
    } catch (err) {
      console.error('Error loading student dashboard data:', err);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchStudentData();
    }
  }, [user]);

  const handleApply = async (drive) => {
    if (!studentProfile) return;
    try {
      const payload = {
        studentRegisterNumber: studentProfile.registerNumber,
        companyName: drive.companyName,
        role: drive.role,
        status: 'applied',
        sourceId: `app-${studentProfile.registerNumber}-${drive.companyName}-${drive.role}-${Date.now()}`
      };
      await saveResource('applications', payload);
      // Reload application list
      const appRes = await loadResource('applications', { studentRegisterNumber: studentProfile.registerNumber });
      setMyApplications(appRes?.items || []);
    } catch (err) {
      alert(err.message || 'Failed to apply for drive');
    }
  };

  if (loading && !studentProfile) {
    return <Loader />;
  }

  // Filter drives based on student eligibility (CGPA >= drive eligibility CGPA)
  const eligibleDrives = drivesList.filter((drive) => {
    const cgpaEligible = studentProfile ? studentProfile.cgpa >= (drive.eligibilityCgpa || 0) : true;
    const matchesSearch = drive.companyName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          drive.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          drive.role?.toLowerCase().includes(searchQuery.toLowerCase());
    return cgpaEligible && matchesSearch;
  });

  const hasApplied = (drive) => {
    return myApplications.some(
      (app) => app.companyName === drive.companyName && app.role === drive.role
    );
  };

  return (
    <div className="student-dashboard">
      {studentProfile ? (
        <section className="student-profile panel" style={{ maxWidth: '100%', marginBottom: '24px' }}>
          <h2>My Profile</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <p><strong>Name:</strong> {studentProfile.name}</p>
            <p><strong>Register Number:</strong> {studentProfile.registerNumber}</p>
            <p><strong>Department:</strong> {studentProfile.department}</p>
            <p><strong>CGPA:</strong> {studentProfile.cgpa}</p>
            <p><strong>Status:</strong> <span className={`badge ${studentProfile.placementStatus}`}>{studentProfile.placementStatus || studentProfile.status}</span></p>
          </div>
        </section>
      ) : (
        <div className="error">No student profile found matching your registered email. Contact admin.</div>
      )}

      <ErrorMessage message={error} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
        {/* Drives List */}
        <section className="panel" style={{ maxWidth: '100%' }}>
          <div className="page-head" style={{ marginBottom: '14px' }}>
            <h2>Eligible Placement Drives</h2>
            <input
              data-testid="drive-search-input"
              type="text"
              placeholder="Search by company or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ maxWidth: '300px' }}
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Package (LPA)</th>
                  <th>Eligible CGPA</th>
                  <th>Location</th>
                  <th>Deadline</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {eligibleDrives.map((drive) => {
                  const applied = hasApplied(drive);
                  return (
                    <tr key={drive._id}>
                      <td><strong>{drive.companyName}</strong></td>
                      <td>{drive.role}</td>
                      <td>{drive.packageLpa || 'N/A'}</td>
                      <td>{drive.eligibilityCgpa || 0}</td>
                      <td>{drive.location}</td>
                      <td>{drive.registrationDeadline ? new Date(drive.registrationDeadline).toLocaleDateString() : 'N/A'}</td>
                      <td>
                        {applied ? (
                          <button disabled style={{ background: '#64748b' }}>Applied</button>
                        ) : (
                          <button
                            data-testid={`apply-btn-${drive._id}`}
                            onClick={() => handleApply(drive)}
                          >
                            Apply Now
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {eligibleDrives.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty">No eligible open placement drives found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Applications Track */}
        <section className="panel" style={{ maxWidth: '100%' }}>
          <h2>My Applications & Status Tracker</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Applied On</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {myApplications.map((app) => (
                  <tr key={app._id}>
                    <td><strong>{app.companyName}</strong></td>
                    <td>{app.role}</td>
                    <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge ${app.status}`} style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontWeight: 'bold',
                        color: '#fff',
                        backgroundColor: app.status === 'selected' || app.status === 'placed' ? '#16a34a' :
                                         app.status === 'shortlisted' ? '#ca8a04' :
                                         app.status === 'rejected' ? '#dc2626' : '#475569'
                      }}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {myApplications.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty">You have not applied to any drives yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StudentDashboard;
