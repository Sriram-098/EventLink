import React from 'react';
import useStore from '../store/useStore';
import { formatTimestamp } from '../utils/dateUtils';
import './EventLogsModal.css';

function EventLogsModal() {
  const { eventLogs, showLogsModal, closeLogsModal, viewTimezone } = useStore();

  if (!showLogsModal) return null;

  return (
    <div className="modal-overlay" onClick={closeLogsModal}>
      <div className="logs-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="logs-header">
          <h3 className="logs-title">Event Update History</h3>
          <button
            type="button"
            className="modal-close"
            onClick={closeLogsModal}
          >
            &times;
          </button>
        </div>

        <div className="logs-body">
          {eventLogs.length === 0 ? (
            <p className="logs-empty">No update history yet</p>
          ) : (
            <ul className="logs-list">
              {eventLogs.map((log) => (
                <li key={log._id} className="log-item">
                  <div className="log-time">
                    <span className="log-clock">&#128336;</span>
                    <span>{formatTimestamp(log.timestamp, viewTimezone)}</span>
                  </div>
                  <div className="log-message">{log.message}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventLogsModal;
