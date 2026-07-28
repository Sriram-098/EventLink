import React, { useState, useEffect } from 'react';
import useStore from '../store/useStore';
import { updateEvent as apiUpdateEvent } from '../api';
import { toUTC, toLocalDateStr, toLocalTimeStr } from '../utils/dateUtils';
import TIMEZONES from '../utils/timezones';
import ProfileMultiSelect from './ProfileMultiSelect';
import CalendarPicker from './CalendarPicker';
import './EditEventModal.css';

function EditEventModal() {
  const { selectedEvent, closeEditModal, replaceEvent } = useStore();
  const [profileIds, setProfileIds] = useState([]);
  const [timezone, setTimezone] = useState('America/New_York');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('09:00');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!selectedEvent) return;
    const tz = selectedEvent.timezone;
    setTimezone(tz);
    setProfileIds(selectedEvent.profiles.map(p => p._id));
    setStartDate(toLocalDateStr(selectedEvent.startDate, tz));
    setStartTime(toLocalTimeStr(selectedEvent.startDate, tz));
    setEndDate(toLocalDateStr(selectedEvent.endDate, tz));
    setEndTime(toLocalTimeStr(selectedEvent.endDate, tz));
  }, [selectedEvent]);

  if (!selectedEvent) return null;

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
      const res = await apiUpdateEvent(selectedEvent._id, { profiles: profileIds, timezone, startDate: startUTC, endDate: endUTC });
      replaceEvent(res.data);
      closeEditModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update event');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={closeEditModal}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Edit Event</h3>
          <button type="button" className="modal-close" onClick={closeEditModal}>&times;</button>
        </div>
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
          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={closeEditModal}>Cancel</button>
            <button type="submit" className="update-btn" disabled={submitting}>
              {submitting ? 'Updating...' : 'Update Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditEventModal;
