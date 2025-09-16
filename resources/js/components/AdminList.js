import React, { useState } from 'react';
import axios from 'axios';

function AdminList({ admins, loading, onRefresh }) {
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({
        admin_id: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: '',
        role: ''
    });
    const [saving, setSaving] = useState(false);

    const startEdit = (admin) => {
        setEditingId(admin.id);
        setEditForm({
            admin_id: admin.admin_id || '',
            first_name: admin.first_name || '',
            last_name: admin.last_name || '',
            email: admin.email || '',
            phone: admin.phone || '',
            address: admin.address || '',
            role: admin.role || ''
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
            await axios.put(`/admins/${id}`, editForm);
            setEditingId(null);
            await onRefresh();
        } catch (error) {
            console.error('Error updating admin:', error);
            alert('Error updating admin');
        } finally {
            setSaving(false);
        }
    };
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this admin?')) {
            try {
                await axios.delete(`/admins/${id}`);
                onRefresh();
            } catch (error) {
                console.error('Error deleting admin:', error);
                alert('Error deleting admin');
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
                <h5 className="mb-0">Admins List</h5>
                <button className="btn btn-sm btn-outline-primary" onClick={onRefresh}>
                    Refresh
                </button>
            </div>
            <div className="card-body">
                {admins.length === 0 ? (
                    <p className="text-muted text-center">No admins found</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Admin ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Address</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {admins.map((admin) => (
                                    <tr key={admin.id}>
                                        <td>
                                            {editingId === admin.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="admin_id"
                                                    value={editForm.admin_id}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                admin.admin_id
                                            )}
                                        </td>
                                        <td>
                                            {editingId === admin.id ? (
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
                                                `${admin.first_name} ${admin.last_name}`
                                            )}
                                        </td>
                                        <td>
                                            {editingId === admin.id ? (
                                                <input
                                                    type="email"
                                                    className="form-control form-control-sm"
                                                    name="email"
                                                    value={editForm.email}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                admin.email
                                            )}
                                        </td>
                                        <td>
                                            {editingId === admin.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="phone"
                                                    value={editForm.phone}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                admin.phone || 'N/A'
                                            )}
                                        </td>
                                        <td>
                                            {editingId === admin.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="address"
                                                    value={editForm.address}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                admin.address || 'N/A'
                                            )}
                                        </td>
                                        <td>
                                            {editingId === admin.id ? (
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm"
                                                    name="role"
                                                    value={editForm.role}
                                                    onChange={handleEditChange}
                                                />
                                            ) : (
                                                admin.role || 'N/A'
                                            )}
                                        </td>
                                        <td className="text-nowrap">
                                            {editingId === admin.id ? (
                                                <>
                                                    <button
                                                        className="btn btn-sm btn-success me-2"
                                                        onClick={() => handleSave(admin.id)}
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
                                                        onClick={() => startEdit(admin)}
                                                    >
                                                        Edit
                                                    </button>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(admin.id)}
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

export default AdminList;


