import React from 'react';

const ClassroomList = ({ classrooms }) => {
    return (
        <div className="glass-card animate-fade-in" style={{ height: 'fit-content' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Saved Classrooms</h2>

            {classrooms.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                    No classrooms added yet.
                </p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>Room ID</th>
                                <th>Capacity</th>
                                <th>Floor</th>
                                <th>Washroom</th>
                            </tr>
                        </thead>
                        <tbody>
                            {classrooms.map((room) => (
                                <tr key={room.roomId}>
                                    <td style={{ fontWeight: 600 }}>{room.roomId}</td>
                                    <td>
                                        <span className="badge badge-indigo">{room.capacity} Seats</span>
                                    </td>
                                    <td>Floor {room.floorNo}</td>
                                    <td>{room.nearWashroom ? '✅ Near' : '❌ N/A'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ClassroomList;
