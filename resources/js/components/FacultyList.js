import React, { useState } from 'react';
import axios from 'axios';

function FacultyList({ faculties, loading, onRefresh }) {
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({
        faculty_id: '',
        first_name: '',
        last_name: '',
        email: '',
        department: '',
        phone: '',
        office_location: ''
    });
    const [saving, setSaving] = useState(false);

    const startEdit = (faculty) => {
        setEditingId(faculty.id);
        setEditForm({
            faculty_id: faculty.faculty_id || '',
            first_name: faculty.first_name || '',
            last_name: faculty.last_name || '',
            email: faculty.email || '',
            department: faculty.department || '',
            phone: faculty.phone || '',
            office_location: faculty.office_location || ''
        });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setSaving(false);
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async (id) => {
        try {
            setSaving(true);
            await axios.put(`/faculties/${id}`, editForm);
            setEditingId(null);
            await onRefresh();
        } catch (error) {
            console.error('Error updating faculty:', error);
            alert('Error updating faculty');
        } finally {
            setSaving(false);
        }
    };
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this faculty?')) {
            try {
                await axios.delete(`/faculties/${id}`);
                onRefresh();
            } catch (error) {
                console.error('Error deleting faculty:', error);
                alert('Error deleting faculty');
            }
        }
    };

    if (loading) {
        return (
            <div className="text-center">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Faculties List</h5>
                <button className="btn btn-sm btn-outline-primary" onClick={onRefresh}>
                    Refresh
                </button>
            </div>
            <div className="card-body">
                {faculties.length === 0 ? (
                    <p className="text-muted text-center">No faculties found</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Faculty ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Phone</th>
                                    <th>Office</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {faculties.map((faculty) => (
                                    <tr key={faculty.id}>
                                        <td>
                                            {editingId === faculty.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="faculty_id"
                                                    value={editForm.faculty_id}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                faculty.faculty_id
                                            )}
                                        </td>
                                        <td>
                                            {editingId === faculty.id ? (
                                                <div className="d-flex gap-2">
                                                    <input
                                                        type="text"
                                                        className="form-control form-control-sm"
                                                        name="first_name"
                                                        placeholder="First name"
                                                        value={editForm.first_name}
                                                        onChange={handleEditChange}
                                                    />
                                                    <input
                                                        type="text"
                                                        className="form-control form-control-sm"
                                                        name="last_name"
                                                        placeholder="Last name"
                                                        value={editForm.last_name}
                                                        onChange={handleEditChange}
                                                    />
                                                </div>
                                            ) : (
                                                `${faculty.first_name} ${faculty.last_name}`
                                            )}
                                        </td>
                                        <td>
                                            {editingId === faculty.id ? (
                                                <input
                                                    type="email"
                                                    className="form-control form-control-sm"
                                                    name="email"
                                                    value={editForm.email}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                faculty.email
                                            )}
                                        </td>
                                        <td>
                                            {editingId === faculty.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="department"
                                                    value={editForm.department}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                faculty.department
                                            )}
                                        </td>
                                        <td>
                                            {editingId === faculty.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="phone"
                                                    value={editForm.phone}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                faculty.phone || 'N/A'
                                            )}
                                        </td>
                                        <td>
                                            {editingId === faculty.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="office_location"
                                                    value={editForm.office_location}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                faculty.office_location || 'N/A'
                                            )}
                                        </td>
                                        <td className="text-nowrap">
                                            {editingId === faculty.id ? (
                                                <>
                                                    <button
                                                        className="btn btn-sm btn-success me-2"
                                                        onClick={() => handleSave(faculty.id)}
                                                        disabled={saving}
                                                    >
                                                        {saving ? 'Saving...' : 'Save'}
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-secondary"
                                                        onClick={cancelEdit}
                                                        disabled={saving}
                                                    >
                                                        Cancel
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button
                                                        className="btn btn-sm btn-outline-primary me-2"
                                                        onClick={() => startEdit(faculty)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() => handleDelete(faculty.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default FacultyList;
