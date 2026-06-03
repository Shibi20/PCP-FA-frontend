import { useEffect, useState } from 'react';
import { usePlacement } from '../context/PlacementContext.jsx';
import Loader from './Loader.jsx';
import ErrorMessage from './ErrorMessage.jsx';

const InterviewScheduleForm = ({ onScheduleSuccess }) => {
  const { loadResource, scheduleInterview, loading, error } = usePlacement();
  const [applications, setApplications] = useState([]);
  const [formData, setFormData] = useState({
    applicationId: '',
    scheduledAt: '',
    round: 'Round 1',
    interviewer: ''
  });
  const [successMsg, setSuccessMsg] = useState('');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await loadResource('applications', { limit: 100 });
        // Filter out applications that are rejected or selected
        const activeApps = (res?.items || []).filter(
          (app) => app.status !== 'rejected' && app.status !== 'selected' && app.status !== 'placed'
        );
        setApplications(activeApps);
      } catch (err) {
        console.error('Error fetching applications for scheduling:', err);
      }
    };
    fetchApps();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setValidationError('');

    if (!formData.applicationId) {
      setValidationError('Please select an application');
      return;
    }
    if (!formData.scheduledAt) {
      setValidationError('Please specify a date and time');
      return;
    }

    const date = new Date(formData.scheduledAt);
    if (date < new Date()) {
      setValidationError('Interview date must be in the future');
      return;
    }

    try {
      await scheduleInterview(formData);
      setSuccessMsg('Interview scheduled successfully!');
      setFormData({
        applicationId: '',
        scheduledAt: '',
        round: 'Round 1',
        interviewer: ''
      });
      if (onScheduleSuccess) onScheduleSuccess();
    } catch (err) {
      // Error is handled by context, but we show inline if needed
    }
  };

  return (
    <div className="interview-schedule-form panel" style={{ maxWidth: '100%' }}>
      <h3>Schedule Interview Round</h3>
      {successMsg && <div className="notice" style={{ color: '#16a34a', fontWeight: 'bold' }}>{successMsg}</div>}
      {validationError && <div className="error">{validationError}</div>}
      <ErrorMessage message={error} />

      <form onSubmit={handleSubmit} className="form">
        <label>
          Select Application
          <select
            data-testid="schedule-application-id"
            name="applicationId"
            value={formData.applicationId}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose Application --</option>
            {applications.map((app) => (
              <option key={app._id} value={app._id}>
                Reg: {app.studentRegisterNumber} | Company: {app.companyName} | Role: {app.role} ({app.status})
              </option>
            ))}
          </select>
        </label>

        <label>
          Scheduled Date & Time
          <input
            data-testid="schedule-date"
            type="datetime-local"
            name="scheduledAt"
            value={formData.scheduledAt}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Round Name
          <input
            data-testid="schedule-round"
            type="text"
            name="round"
            value={formData.round}
            onChange={handleChange}
            placeholder="e.g. Round 1, Technical Panel, HR Interview"
            required
          />
        </label>

        <label>
          Interviewer Name (Optional)
          <input
            data-testid="schedule-interviewer"
            type="text"
            name="interviewer"
            value={formData.interviewer}
            onChange={handleChange}
            placeholder="e.g. John Doe"
          />
        </label>

        <button
          data-testid="schedule-submit-btn"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Scheduling...' : 'Schedule Interview'}
        </button>
      </form>
    </div>
  );
};

export default InterviewScheduleForm;
