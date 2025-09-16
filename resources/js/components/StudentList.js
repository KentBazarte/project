import React, { useState } from 'react';
import axios from 'axios';

function StudentList({ students, loading, onRefresh }) {
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({
        student_id: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: ''
    });
    const [saving, setSaving] = useState(false);

    const startEdit = (student) => {
        setEditingId(student.id);
        setEditForm({
            student_id: student.student_id || '',
            first_name: student.first_name || '',
            last_name: student.last_name || '',
            email: student.email || '',
            phone: student.phone || '',
            address: student.address || ''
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
            await axios.put(`/students/${id}`, editForm);
            setEditingId(null);
            await onRefresh();
        } catch (error) {
            console.error('Error updating student:', error);
            alert('Error updating student');
        } finally {
            setSaving(false);
        }
    };
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await axios.delete(`/students/${id}`);
                onRefresh();
            } catch (error) {
                console.error('Error deleting student:', error);
                alert('Error deleting student');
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
                <h5 className="mb-0">Students List</h5>
                <button className="btn btn-sm btn-outline-primary" onClick={onRefresh}>
                    Refresh
                </button>
            </div>
            <div className="card-body">
                {students.length === 0 ? (
                    <p className="text-muted text-center">No students found</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Student ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Address</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student) => (
                                    <tr key={student.id}>
                                        <td>
                                            {editingId === student.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="student_id"
                                                    value={editForm.student_id}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                student.student_id
                                            )}
                                        </td>
                                        <td>
                                            {editingId === student.id ? (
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
                                                `${student.first_name} ${student.last_name}`
                                            )}
                                        </td>
                                        <td>
                                            {editingId === student.id ? (
                                                <input
                                                    type="email"
                                                    className="form-control form-control-sm"
                                                    name="email"
                                                    value={editForm.email}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                student.email
                                            )}
                                        </td>
                                        <td>
                                            {editingId === student.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="phone"
                                                    value={editForm.phone}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                student.phone || 'N/A'
                                            )}
                                        </td>
                                        <td>
                                            {editingId === student.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="address"
                                                    value={editForm.address}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                student.address || 'N/A'
                                            )}
                                        </td>
                                        <td className="text-nowrap">
                                            {editingId === student.id ? (
                                                <>
                                                    <button
                                                        className="btn btn-sm btn-success me-2"
                                                        onClick={() => handleSave(student.id)}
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
                                                        onClick={() => startEdit(student)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() => handleDelete(student.id)}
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

export default StudentList;
