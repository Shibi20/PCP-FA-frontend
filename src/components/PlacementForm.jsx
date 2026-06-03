import { useState } from 'react';

const fields = {
  students: ['registerNumber', 'name', 'email', 'department', 'batch', 'cgpa', 'placementStatus', 'sourceId'],
  companies: ['name', 'industry', 'website', 'location', 'packageLpa', 'eligibilityCgpa', 'sourceId'],
  drives: ['title', 'companyName', 'role', 'status', 'location', 'packageLpa', 'eligibilityCgpa', 'sourceId'],
  applications: ['studentRegisterNumber', 'companyName', 'role', 'status', 'sourceId'],
  rounds: ['studentRegisterNumber', 'companyName', 'roundName', 'roundType', 'result', 'feedback', 'sourceId']
};

const PlacementForm = ({ resource, onSubmit }) => {
  const [form, setForm] = useState({});
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <form
      className="form compact-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ ...form, sourceId: form.sourceId || `${resource}-${Date.now()}` });
        setForm({});
      }}
    >
      {(fields[resource] || []).map((field) => (
        <label key={field}>
          {field}
          <input
            data-testid={`${field}-input`}
            value={form[field] || ''}
            onChange={(event) => update(field, event.target.value)}
            required={['registerNumber', 'name', 'companyName', 'title', 'studentRegisterNumber', 'roundName'].includes(field)}
          />
        </label>
      ))}
      <button data-testid="save-record-btn" type="submit">Save Record</button>
    </form>
  );
};

export default PlacementForm;
