import { usePlacement } from '../context/PlacementContext.jsx';

const headers = {
  students: ['registerNumber', 'name', 'department', 'batch', 'cgpa', 'placementStatus'],
  companies: ['name', 'industry', 'location', 'packageLpa', 'eligibilityCgpa'],
  drives: ['title', 'companyName', 'role', 'status', 'driveDate'],
  applications: ['studentRegisterNumber', 'companyName', 'role', 'status', 'appliedAt'],
  rounds: ['studentRegisterNumber', 'companyName', 'roundName', 'roundType', 'result']
};

const PlacementTable = ({ resource, items, onDelete }) => {
  const columns = headers[resource] || [];
  const { updateInterviewResult, saveResource, loadResource } = usePlacement();

  const handleUpdateAppStatus = async (item, newStatus) => {
    try {
      // Create a payload excluding mongoose properties we shouldn't overwrite, or just send fields
      const payload = {
        studentRegisterNumber: item.studentRegisterNumber,
        companyName: item.companyName,
        role: item.role,
        status: newStatus,
        sourceId: item.sourceId || `app-${item.studentRegisterNumber}-${Date.now()}`
      };
      await saveResource('applications', payload, item._id);
      await loadResource('applications');
    } catch (err) {
      alert(err.message || 'Failed to update application status');
    }
  };

  const handleUpdateRoundResult = async (id, newResult) => {
    try {
      await updateInterviewResult(id, newResult);
      await loadResource('rounds');
    } catch (err) {
      alert(err.message || 'Failed to update interview result');
    }
  };

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => <th key={column}>{column}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              {columns.map((column) => (
                <td key={column}>
                  {column.toLowerCase().includes('date') || column === 'appliedAt' ? (
                    item[column] ? new Date(item[column]).toLocaleDateString() : '-'
                  ) : column === 'status' || column === 'result' ? (
                    <span className={`badge ${item[column]}`} style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      color: '#fff',
                      backgroundColor: item[column] === 'pass' || item[column] === 'selected' || item[column] === 'placed' ? '#16a34a' :
                                       item[column] === 'fail' || item[column] === 'rejected' ? '#dc2626' : '#ca8a04'
                    }}>
                      {String(item[column] ?? '-')}
                    </span>
                  ) : (
                    String(item[column] ?? '-')
                  )}
                </td>
              ))}
              <td>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {/* Round actions */}
                  {resource === 'rounds' && item.result === 'pending' && (
                    <>
                      <button
                        data-testid={`pass-btn-${item._id}`}
                        style={{ background: '#16a34a', minHeight: '30px', padding: '0 8px', fontSize: '12px' }}
                        type="button"
                        onClick={() => handleUpdateRoundResult(item._id, 'pass')}
                      >
                        Pass
                      </button>
                      <button
                        data-testid={`fail-btn-${item._id}`}
                        style={{ background: '#dc2626', minHeight: '30px', padding: '0 8px', fontSize: '12px' }}
                        type="button"
                        onClick={() => handleUpdateRoundResult(item._id, 'fail')}
                      >
                        Fail
                      </button>
                    </>
                  )}

                  {/* Application actions */}
                  {resource === 'applications' && item.status === 'applied' && (
                    <>
                      <button
                        data-testid={`shortlist-btn-${item._id}`}
                        style={{ background: '#ca8a04', minHeight: '30px', padding: '0 8px', fontSize: '12px' }}
                        type="button"
                        onClick={() => handleUpdateAppStatus(item, 'shortlisted')}
                      >
                        Shortlist
                      </button>
                      <button
                        data-testid={`reject-btn-${item._id}`}
                        style={{ background: '#dc2626', minHeight: '30px', padding: '0 8px', fontSize: '12px' }}
                        type="button"
                        onClick={() => handleUpdateAppStatus(item, 'rejected')}
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {/* Shortlisted application selection actions */}
                  {resource === 'applications' && item.status === 'shortlisted' && (
                    <>
                      <button
                        data-testid={`select-btn-${item._id}`}
                        style={{ background: '#16a34a', minHeight: '30px', padding: '0 8px', fontSize: '12px' }}
                        type="button"
                        onClick={() => handleUpdateAppStatus(item, 'selected')}
                      >
                        Select
                      </button>
                      <button
                        data-testid={`reject-btn-${item._id}`}
                        style={{ background: '#dc2626', minHeight: '30px', padding: '0 8px', fontSize: '12px' }}
                        type="button"
                        onClick={() => handleUpdateAppStatus(item, 'rejected')}
                      >
                        Reject
                      </button>
                    </>
                  )}

                  <button
                    data-testid="delete-record-btn"
                    style={{ background: '#64748b', minHeight: '30px', padding: '0 8px', fontSize: '12px' }}
                    type="button"
                    onClick={() => onDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td className="empty" colSpan={columns.length + 1}>No records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PlacementTable;
