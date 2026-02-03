import React, { useState } from 'react';

const ClassroomForm = ({ onAdd }) => {
    const [formData, setFormData] = useState({
        roomId: '',
        capacity: '',
        floorNo: '',
        nearWashroom: false
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.roomId || !formData.capacity || !formData.floorNo) return;

        onAdd({
            ...formData,
            capacity: parseInt(formData.capacity),
            floorNo: parseInt(formData.floorNo)
        });

        setFormData({
            roomId: '',
            capacity: '',
            floorNo: '',
            nearWashroom: false
        });
    };

    return (
        <div className="glass-card animate-fade-in">
            <h2 style={{ marginBottom: '1.5rem' }}>Add New Classroom</h2>
            <form onSubmit={handleSubmit} className="grid">
                <div>
                    <label>Room ID (Unique)</label>
                    <input
                        type="text"
                        placeholder="e.g. CR-101"
                        value={formData.roomId}
                        onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                        required
                    />
                </div>

                <div className="grid grid-cols-2">
                    <div>
                        <label>Capacity</label>
                        <input
                            type="number"
                            placeholder="Total Seats"
                            value={formData.capacity}
                            onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                            required
                            min="1"
                        />
                    </div>
                    <div>
                        <label>Floor Number</label>
                        <input
                            type="number"
                            placeholder="0 for Ground"
                            value={formData.floorNo}
                            onChange={(e) => setFormData({ ...formData, floorNo: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <input
                        type="checkbox"
                        id="nearWashroom"
                        style={{ width: 'auto', marginTop: 0, cursor: 'pointer' }}
                        checked={formData.nearWashroom}
                        onChange={(e) => setFormData({ ...formData, nearWashroom: e.target.checked })}
                    />
                    <label htmlFor="nearWashroom" style={{ cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                        Near Washroom
                    </label>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Add Classroom
                </button>
            </form>
        </div>
    );
};

export default ClassroomForm;
