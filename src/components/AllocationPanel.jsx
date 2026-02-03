import React, { useState } from 'react';
import { allocateExam } from '../utils/allocationLogic';

const AllocationPanel = ({ classrooms }) => {
    const [studentCount, setStudentCount] = useState('');
    const [result, setResult] = useState(null);

    const handleAllocate = () => {
        const count = parseInt(studentCount);
        const allocation = allocateExam(count, classrooms);
        setResult(allocation);
    };

    return (
        <div className="grid animate-fade-in">
            <div className="glass-card">
                <h2 style={{ marginBottom: '1.5rem' }}>Allocate Exam Seats</h2>
                <div className="grid">
                    <div>
                        <label>Total Students</label>
                        <input
                            type="number"
                            placeholder="Number of students"
                            value={studentCount}
                            onChange={(e) => setStudentCount(e.target.value)}
                            min="1"
                        />
                    </div>
                    <button onClick={handleAllocate} className="btn btn-primary">
                        Calculate Allocation
                    </button>
                </div>
            </div>

            {result && (
                <div className="glass-card" style={{ border: result.error ? '1px solid #ef4444' : '1px solid var(--primary)' }}>
                    <h3 style={{ marginBottom: '1rem', color: result.error ? '#f87171' : 'var(--accent)' }}>
                        Allocation Result
                    </h3>

                    {result.error ? (
                        <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '0.5rem', color: '#f87171' }}>
                            <strong>Error:</strong> {result.error}
                        </div>
                    ) : (
                        <div>
                            <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '2rem' }}>
                                <div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Allocated Capacity</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{result.totalCapacity}</div>
                                </div>
                                <div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Rooms Used</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{result.allocatedRooms.length}</div>
                                </div>
                            </div>

                            <div style={{ overflowX: 'auto' }}>
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Room ID</th>
                                            <th>Capacity</th>
                                            <th>Floor</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {result.allocatedRooms.map((room) => (
                                            <tr key={room.roomId}>
                                                <td>{room.roomId}</td>
                                                <td>{room.capacity}</td>
                                                <td>Floor {room.floorNo}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )
                    }
                </div >
            )}
        </div >
    );
};

export default AllocationPanel;
