import React from 'react';
import axios from 'axios';

function AdminList({ admins, loading, onRefresh }) {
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
                                        <td>{admin.admin_id}</td>
                                        <td>{admin.first_name} {admin.last_name}</td>
                                        <td>{admin.email}</td>
                                        <td>{admin.phone || 'N/A'}</td>
                                        <td>{admin.address || 'N/A'}</td>
                                        <td>{admin.role || 'N/A'}</td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(admin.id)}
                                            >
                                                Delete
                                            </button>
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


