import React, { useEffect, useState } from 'react';
import useStore from '../store/useStore';
import { fetchEvents, fetchEventLogs, saveProfileTimezone } from '../api';
import { formatDate, formatTime, formatTimestamp } from '../utils/dateUtils';
import TIMEZONES from '../utils/timezones';
import './EventsList.css';

function EventsList() {
  const {
    currentProfile,
    events,
    setEvents,
    viewTimezone,
    setViewTimezone,
    updateStoredProfile,
    openEditModal,
    openLogsModal,
  } = useStore();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetchEvents(currentProfile?._id || null);
        setEvents(res.data);
      } catch (err) {
        console.error('Failed to load events', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [currentProfile, setEvents]);

  const handleTimezoneChange = async (e) => {
    const tz = e.target.value;
    setViewTimezone(tz);

    if (currentProfile) {
      try {
        const res = await saveProfileTimezone(currentProfile._id, tz);
        updateStoredProfile(res.data);
      } catch (err) {
        console.error('Failed to save timezone', err);
      }
    }
  };

  const handleViewLogs = async (event) => {
    try {
      const res = await fetchEventLogs(event._id);
      openLogsModal(event, res.data);
    } catch (err) {
      console.error('Failed to load logs', err);
    }
  };

  return (
    <div className="events-card">
      <div className="events-header">
        <h2 className="events-title">Events</h2>

        <div className="tz-row">
          <label className="tz-label">View in Timezone</label>
          <select
            className="tz-select"
            value={viewTimezone}
            onChange={handleTimezoneChange}
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="events-list">
        {loading && <p className="events-empty">Loading events...</p>}

        {!loading && events.length === 0 && (
          <p className="events-empty">No events found</p>
        )}

        {!loading &&
          events.map((event) => (
            <EventCard
              key={event._id}
              event={event}
              viewTimezone={viewTimezone}
              onEdit={() => openEditModal(event)}
              onViewLogs={() => handleViewLogs(event)}
            />
          ))}
      </div>
    </div>
  );
}

function EventCard({ event, viewTimezone, onEdit, onViewLogs }) {
  const profileNames = event.profiles.map((p) => p.name).join(', ');

  return (
    <div className="event-card">
      <div className="event-profiles">
        <span className="ev-icon">&#128100;</span>
        <span className="ev-profile-names">{profileNames}</span>
      </div>

      <div className="event-datetime-block">
        <div className="ev-date-row">
          <span className="ev-icon">&#128197;</span>
          <span className="ev-label">Start:</span>
          <span>{formatDate(event.startDate, viewTimezone)}</span>
        </div>
        <div className="ev-time-row">
          <span className="ev-icon">&#9719;</span>
          <span>{formatTime(event.startDate, viewTimezone)}</span>
        </div>
      </div>

      <div className="event-datetime-block">
        <div className="ev-date-row">
          <span className="ev-icon">&#128197;</span>
          <span className="ev-label">End:</span>
          <span>{formatDate(event.endDate, viewTimezone)}</span>
        </div>
        <div className="ev-time-row">
          <span className="ev-icon">&#9719;</span>
          <span>{formatTime(event.endDate, viewTimezone)}</span>
        </div>
      </div>

      <div className="event-meta">
        <span>Created: {formatTimestamp(event.createdAt, viewTimezone)}</span>
        <span>Updated: {formatTimestamp(event.updatedAt, viewTimezone)}</span>
      </div>

      <div className="event-actions">
        <button className="ev-btn" onClick={onEdit}>
          <span>&#9998;</span> Edit
        </button>
        <button className="ev-btn ev-btn-logs" onClick={onViewLogs}>
          <span>&#128196;</span> View Logs
        </button>
      </div>
    </div>
  );
}

export default EventsList;
