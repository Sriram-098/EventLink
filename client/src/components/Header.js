import React, { useState, useRef, useEffect } from 'react';
import useStore from '../store/useStore';
import { addProfile as apiAddProfile } from '../api';
import './Header.css';

function Header() {
  const { profiles, currentProfile, setCurrentProfile, addProfile } = useStore();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
        setSearch('');
        setError('');
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filtered = profiles.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectProfile = (profile) => {
    setCurrentProfile(profile);
    setOpen(false);
    setSearch('');
  };

  const handleAdd = async () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setAdding(true);
    setError('');
    try {
      const res = await apiAddProfile(trimmed);
      addProfile(res.data);
      setCurrentProfile(res.data);
      setNewName('');
      setOpen(false);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add profile';
      setError(msg);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="app-header">
      <div className="header-left">
        <h1 className="header-title">Event Management</h1>
        <p className="header-sub">Create and manage events across multiple timezones</p>
      </div>

      <div className="profile-selector" ref={dropdownRef}>
        <button
          className={`profile-trigger ${currentProfile ? 'has-profile' : ''}`}
          onClick={() => setOpen(!open)}
        >
          <span>{currentProfile ? currentProfile.name : 'Select current profile...'}</span>
          <span className="trigger-arrow">⌃</span>
        </button>

        {open && (
          <div className="profile-dropdown">
            <div className="dropdown-search">
              <span className="search-icon">&#128269;</span>
              <input
                type="text"
                placeholder="Search current profile..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>

            <ul className="profile-list">
              {filtered.map((profile) => (
                <li
                  key={profile._id}
                  className={`profile-item ${currentProfile?._id === profile._id ? 'active' : ''}`}
                  onClick={() => selectProfile(profile)}
                >
                  {currentProfile?._id === profile._id && (
                    <span className="check-icon">&#10003;</span>
                  )}
                  <span>{profile.name}</span>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="no-results">No profiles found</li>
              )}
            </ul>

            <div className="add-profile-row">
              <input
                type="text"
                placeholder="Add new profile..."
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value);
                  setError('');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                disabled={adding}
              />
              <button
                className="add-btn"
                onClick={handleAdd}
                disabled={adding || !newName.trim()}
              >
                {adding ? '...' : 'Add'}
              </button>
            </div>
            {error && <p className="dropdown-error">{error}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export default Header;
