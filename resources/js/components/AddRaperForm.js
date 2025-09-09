import React, { useState } from 'react';
import axios from 'axios';

function AddRaperForm({ onRaperAdded }) {
    const [formData, setFormData] = useState({
        raper_id: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: '',
        specialization: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post('/rapers', formData);
            setFormData({
                raper_id: '',
                first_name: '',
                last_name: '',
                email: '',
                phone: '',
                address: '',
                specialization: ''
            });
            onRaperAdded();
            alert('Raper added successfully!');
        } catch (error) {
            console.error('Error adding raper:', error);
            alert('Error adding raper');
        }

        setLoading(false);
    };

    return (
        <div className="card">
            <div className="card-header">
                <h5 className="mb-0">Add New Raper</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="raper_id" className="form-label">Raper ID *</label>
                        <input
                            type="text"
                            className="form-control"
                            id="raper_id"
                            name="raper_id"
                            value={formData.raper_id}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="first_name" className="form-label">First Name *</label>
                        <input
                            type="text"
                            className="form-control"
                            id="first_name"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="last_name" className="form-label">Last Name *</label>
                        <input
                            type="text"
                            className="form-control"
                            id="last_name"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email *</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="phone" className="form-label">Phone</label>
                        <input
                            type="text"
                            className="form-control"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="address" className="form-label">Address</label>
                        <textarea
                            className="form-control"
                            id="address"
                            name="address"
                            rows="3"
                            value={formData.address}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <div className="mb-3">
                        <label htmlFor="specialization" className="form-label">Specialization</label>
                        <input
                            type="text"
                            className="form-control"
                            id="specialization"
                            name="specialization"
                            value={formData.specialization}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? 'Adding...' : 'Add Raper'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddRaperForm;
