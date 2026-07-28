import React, { useState, useRef, useEffect } from 'react';
import { dayjs } from '../utils/dateUtils';
import './CalendarPicker.css';

const WEEK_DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function CalendarPicker({ value, onChange, minDate, placeholder }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() =>
    value ? dayjs(value) : dayjs()
  );

  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (value) setView(dayjs(value));
  }, [value]);

  const daysInMonth = view.daysInMonth();
  const firstDay = view.startOf('month').day();

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }

  const handleDayClick = (day) => {
    const selected = view.date(day).format('YYYY-MM-DD');
    if (minDate && selected < minDate) return;
    onChange(selected);
    setOpen(false);
  };

  const isSelected = (day) => {
    if (!value) return false;
    return view.date(day).format('YYYY-MM-DD') === value;
  };

  const isToday = (day) => {
    return view.date(day).format('YYYY-MM-DD') === dayjs().format('YYYY-MM-DD');
  };

  const isDisabled = (day) => {
    if (!minDate) return false;
    return view.date(day).format('YYYY-MM-DD') < minDate;
  };

  const displayValue = value
    ? dayjs(value).format('MMMM Do, YYYY')
    : '';

  return (
    <div className="cal-wrapper" ref={ref}>
      <button
        type="button"
        className="cal-trigger"
        onClick={() => setOpen(!open)}
      >
        <span className="cal-icon">&#128197;</span>
        <span className={value ? 'cal-value' : 'cal-placeholder'}>
          {displayValue || placeholder || 'Pick a date'}
        </span>
      </button>

      {open && (
        <div className="cal-popup">
          <div className="cal-header">
            <button
              type="button"
              className="nav-btn"
              onClick={() => setView(view.subtract(1, 'month'))}
            >
              &#8249;
            </button>
            <span className="cal-month-label">{view.format('MMMM YYYY')}</span>
            <button
              type="button"
              className="nav-btn"
              onClick={() => setView(view.add(1, 'month'))}
            >
              &#8250;
            </button>
          </div>

          <div className="cal-grid">
            {WEEK_DAYS.map((wd) => (
              <span key={wd} className="cal-weekday">{wd}</span>
            ))}
            {cells.map((day, i) => {
              if (day === null) {
                return <span key={`empty-${i}`} className="cal-empty" />;
              }
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleDayClick(day)}
                  disabled={isDisabled(day)}
                  className={[
                    'cal-day',
                    isSelected(day) ? 'selected' : '',
                    isToday(day) && !isSelected(day) ? 'today' : '',
                    isDisabled(day) ? 'disabled' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default CalendarPicker;
