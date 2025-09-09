import React, { useState } from 'react';
import axios from 'axios';

function AddAdminForm({ onAdminAdded }) {
    const [formData, setFormData] = useState({
        admin_id: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: '',
        role: ''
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
            await axios.post('/admins', formData);
            setFormData({
                admin_id: '',
                first_name: '',
                last_name: '',
                email: '',
                phone: '',
                address: '',
                role: ''
            });
            onAdminAdded();
            alert('Admin added successfully!');
        } catch (error) {
            console.error('Error adding admin:', error);
            alert('Error adding admin');
        }

        setLoading(false);
    };

    return (
        <div className="card">
            <div className="card-header">
                <h5 className="mb-0">Add New Admin</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="admin_id" className="form-label">Admin ID *</label>
                        <input
                            type="text"
                            className="form-control"
                            id="admin_id"
                            name="admin_id"
                            value={formData.admin_id}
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
                        <label htmlFor="role" className="form-label">Role</label>
                        <input
                            type="text"
                            className="form-control"
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? 'Adding...' : 'Add Admin'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddAdminForm;


