import React, { useState, useEffect } from 'react';
import ClassroomForm from './components/ClassroomForm';
import ClassroomList from './components/ClassroomList';
import AllocationPanel from './components/AllocationPanel';

const App = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [activeTab, setActiveTab] = useState('add');

  useEffect(() => {
    const saved = localStorage.getItem('classrooms');
    if (saved) setClassrooms(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('classrooms', JSON.stringify(classrooms));
  }, [classrooms]);

  const addClassroom = (room) => {
    if (classrooms.find(c => c.roomId === room.roomId)) {
      alert("Room ID already exists!");
      return;
    }
    setClassrooms([...classrooms, room]);
  };

  const totalCapacity = classrooms.reduce((sum, r) => sum + r.capacity, 0);

  return (
    <div className="app-wrapper">
      <aside className="sidebar">
        <div style={{ padding: '0 0.5rem 2rem' }}>
          <h1 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.75rem', color: '#ffffff' }}>
            Room Allocator
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>DASHBOARD SYSTEM</p>
        </div>

        <nav>
          <button
            className={`nav-item ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            <span>➕</span> Add Classroom
          </button>
          <button
            className={`nav-item ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
          >
            <span>📋</span> Classroom List
          </button>
          <button
            className={`nav-item ${activeTab === 'allocate' ? 'active' : ''}`}
            onClick={() => setActiveTab('allocate')}
          >
            <span>⚡</span> Allocate Seats
          </button>
        </nav>


      </aside>

      <main className="main-content">
        <div className="dashboard-container">
          <div className="stats-grid animate-slide">
            <div className="stat-card">
              <div className="stat-value">{classrooms.length}</div>
              <div className="stat-label">Total Classrooms</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{totalCapacity}</div>
              <div className="stat-label">Total Seat Capacity</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{classrooms.length > 0 ? Math.max(...classrooms.map(r => r.floorNo)) : 0}</div>
              <div className="stat-label">Highest Floor</div>
            </div>
          </div>

          <div className="content-area">
            {activeTab === 'add' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                <ClassroomForm onAdd={addClassroom} />
              </div>
            )}

            {activeTab === 'list' && (
              <div className="animate-slide">
                <ClassroomList classrooms={classrooms} />
              </div>
            )}

            {activeTab === 'allocate' && (
              <div className="animate-slide">
                <AllocationPanel classrooms={classrooms} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
