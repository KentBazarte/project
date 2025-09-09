import React, { useState } from 'react';
import axios from 'axios';

function AddFacultyForm({ onFacultyAdded }) {
    const [formData, setFormData] = useState({
        faculty_id: '',
        first_name: '',
        last_name: '',
        email: '',
        department: '',
        phone: '',
        office_location: ''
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
            await axios.post('/faculties', formData);
            setFormData({
                faculty_id: '',
                first_name: '',
                last_name: '',
                email: '',
                department: '',
                phone: '',
                office_location: ''
            });
            onFacultyAdded();
            alert('Faculty added successfully!');
        } catch (error) {
            console.error('Error adding faculty:', error);
            alert('Error adding faculty');
        }

        setLoading(false);
    };

    return (
        <div className="card">
            <div className="card-header">
                <h5 className="mb-0">Add New Faculty</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="faculty_id" className="form-label">Faculty ID *</label>
                        <input
                            type="text"
                            className="form-control"
                            id="faculty_id"
                            name="faculty_id"
                            value={formData.faculty_id}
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
                        <label htmlFor="department" className="form-label">Department *</label>
                        <input
                            type="text"
                            className="form-control"
                            id="department"
                            name="department"
                            value={formData.department}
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
                        <label htmlFor="office_location" className="form-label">Office Location</label>
                        <input
                            type="text"
                            className="form-control"
                            id="office_location"
                            name="office_location"
                            value={formData.office_location}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? 'Adding...' : 'Add Faculty'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddFacultyForm;
