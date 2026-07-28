import { create } from 'zustand';

const useStore = create((set) => ({
  profiles: [],
  currentProfile: null,
  events: [],
  viewTimezone: 'America/New_York',
  selectedEvent: null,
  showEditModal: false,
  showLogsModal: false,
  eventLogs: [],

  setProfiles: (profiles) => set({ profiles }),
  addProfile: (profile) => set(state => ({ profiles: [...state.profiles, profile] })),
  setCurrentProfile: (profile) => set({
    currentProfile: profile,
    viewTimezone: profile ? profile.timezone : 'America/New_York'
  }),
  updateStoredProfile: (updated) => set(state => ({
    profiles: state.profiles.map(p => p._id === updated._id ? updated : p),
    currentProfile: state.currentProfile?._id === updated._id ? updated : state.currentProfile,
    viewTimezone: state.currentProfile?._id === updated._id ? updated.timezone : state.viewTimezone
  })),
  setEvents: (events) => set({ events }),
  addEvent: (event) => set(state => ({ events: [event, ...state.events] })),
  replaceEvent: (updated) => set(state => ({
    events: state.events.map(e => e._id === updated._id ? updated : e)
  })),
  setViewTimezone: (tz) => set({ viewTimezone: tz }),
  openEditModal: (event) => set({ selectedEvent: event, showEditModal: true }),
  closeEditModal: () => set({ selectedEvent: null, showEditModal: false }),
  openLogsModal: (event, logs) => set({ selectedEvent: event, eventLogs: logs, showLogsModal: true }),
  closeLogsModal: () => set({ selectedEvent: null, eventLogs: [], showLogsModal: false })
}));

export default useStore;
