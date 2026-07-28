import React, { useState, useRef, useEffect } from 'react';
import { addProfile as apiAddProfile } from '../api';
import useStore from '../store/useStore';
import './ProfileMultiSelect.css';

function ProfileMultiSelect({ selectedIds, onChange }) {
  const { profiles, addProfile } = useStore();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
        setSearch('');
        setError('');
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filtered = profiles.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((x) => x !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  const handleAdd = async () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setAdding(true);
    setError('');
    try {
      const res = await apiAddProfile(trimmed);
      addProfile(res.data);
      onChange([...selectedIds, res.data._id]);
      setNewName('');
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not add profile';
      setError(msg);
    } finally {
      setAdding(false);
    }
  };

  const getLabel = () => {
    if (selectedIds.length === 0) return null;
    if (selectedIds.length === 1) {
      const p = profiles.find((x) => x._id === selectedIds[0]);
      return p ? p.name : '1 profile selected';
    }
    return `${selectedIds.length} profiles selected`;
  };

  const label = getLabel();

  return (
    <div className="pms-wrapper" ref={ref}>
      <button
        type="button"
        className={`pms-trigger ${label ? 'has-selection' : ''}`}
        onClick={() => setOpen(!open)}
      >
        <span className={label ? 'pms-label' : 'pms-placeholder'}>
          {label || 'Select profiles...'}
        </span>
        <span className="pms-arrow">⌃</span>
      </button>

      {open && (
        <div className="pms-dropdown">
          <div className="pms-search">
            <span className="pms-search-icon">&#128269;</span>
            <input
              type="text"
              placeholder="Search profiles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>

          <ul className="pms-list">
            {filtered.map((profile) => {
              const checked = selectedIds.includes(profile._id);
              return (
                <li
                  key={profile._id}
                  className={`pms-item ${checked ? 'checked' : ''}`}
                  onClick={() => toggle(profile._id)}
                >
                  <span className="pms-check">{checked ? '✓' : ''}</span>
                  <span>{profile.name}</span>
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="pms-empty">No profiles found</li>
            )}
          </ul>

          <div className="pms-add-row">
            <span className="pms-plus">+</span>
            <input
              type="text"
              placeholder="Add Profile"
              value={newName}
              onChange={(e) => {
                setNewName(e.target.value);
                setError('');
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              disabled={adding}
            />
            <button
              type="button"
              className="pms-add-btn"
              onClick={handleAdd}
              disabled={adding || !newName.trim()}
            >
              {adding ? '...' : 'Add'}
            </button>
          </div>
          {error && <p className="pms-error">{error}</p>}
        </div>
      )}
    </div>
  );
}

export default ProfileMultiSelect;
