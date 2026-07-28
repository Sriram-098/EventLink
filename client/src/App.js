import React, { useEffect } from 'react';
import useStore from './store/useStore';
import { fetchProfiles } from './api';
import Header from './components/Header';
import CreateEventForm from './components/CreateEventForm';
import EventsList from './components/EventsList';
import EditEventModal from './components/EditEventModal';
import EventLogsModal from './components/EventLogsModal';
import './App.css';

function App() {
  const { setProfiles, showEditModal, showLogsModal } = useStore();

  useEffect(() => {
    fetchProfiles()
      .then((res) => setProfiles(res.data))
      .catch((err) => console.error('Failed to load profiles', err));
  }, [setProfiles]);

  return (
    <div className="app-container">
      <div className="app-inner">
        <Header />

        <div className="panels">
          <div className="panel-left">
            <CreateEventForm />
          </div>
          <div className="panel-right">
            <EventsList />
          </div>
        </div>
      </div>

      {showEditModal && <EditEventModal />}
      {showLogsModal && <EventLogsModal />}
    </div>
  );
}

export default App;
