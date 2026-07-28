import React, { useState } from 'react';
import useStore from '../store/useStore';
import { createEvent as apiCreateEvent } from '../api';
import { toUTC } from '../utils/dateUtils';
import TIMEZONES from '../utils/timezones';
import ProfileMultiSelect from './ProfileMultiSelect';
import CalendarPicker from './CalendarPicker';
import './CreateEventForm.css';

function CreateEventForm() {
  const { addEvent } = useStore();
  const [profileIds, setProfileIds] = useState([]);
  const [timezone, setTimezone] = useState('America/New_York');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('09:00');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (profileIds.length === 0) return setError('Please select at least one profile.');
    if (!startDate || !endDate) return setError('Please pick both a start and end date.');

    const startUTC = toUTC(startDate, startTime, timezone);
    const endUTC = toUTC(endDate, endTime, timezone);
    if (new Date(endUTC) <= new Date(startUTC)) return setError('End date/time must be after start date/time.');

    setSubmitting(true);
    try {
      const res = await apiCreateEvent({ profiles: profileIds, timezone, startDate: startUTC, endDate: endUTC });
      addEvent(res.data);
      setProfileIds([]);
      setStartDate('');
      setStartTime('09:00');
      setEndDate('');
      setEndTime('09:00');
      setTimezone('America/New_York');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create event');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-card">
      <h2 className="form-title">Create Event</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label">Profiles</label>
          <ProfileMultiSelect selectedIds={profileIds} onChange={setProfileIds} />
        </div>
        <div className="form-group">
          <label className="form-label">Timezone</label>
          <select className="form-select" value={timezone} onChange={e => setTimezone(e.target.value)}>
            {TIMEZONES.map(tz => <option key={tz.value} value={tz.value}>{tz.label}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Start Date &amp; Time</label>
          <div className="datetime-row">
            <CalendarPicker value={startDate} onChange={setStartDate} placeholder="Pick a date" />
            <div className="time-input-wrap">
              <span className="time-icon">&#128336;</span>
              <input type="time" className="time-input" value={startTime} onChange={e => setStartTime(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">End Date &amp; Time</label>
          <div className="datetime-row">
            <CalendarPicker value={endDate} onChange={setEndDate} minDate={startDate || undefined} placeholder="Pick a date" />
            <div className="time-input-wrap">
              <span className="time-icon">&#128336;</span>
              <input type="time" className="time-input" value={endTime} onChange={e => setEndTime(e.target.value)} />
            </div>
          </div>
        </div>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? 'Creating...' : '+ Create Event'}
        </button>
      </form>
    </div>
  );
}

export default CreateEventForm;
