import React from 'react';
import axios from 'axios';

function RaperList({ rapers, loading, onRefresh }) {
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this raper?')) {
            try {
                await axios.delete(`/rapers/${id}`);
                onRefresh();
            } catch (error) {
                console.error('Error deleting raper:', error);
                alert('Error deleting raper');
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
                <h5 className="mb-0">Rapers List</h5>
                <button className="btn btn-sm btn-outline-primary" onClick={onRefresh}>
                    Refresh
                </button>
            </div>
            <div className="card-body">
                {rapers.length === 0 ? (
                    <p className="text-muted text-center">No rapers found</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Raper ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Address</th>
                                    <th>Specialization</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rapers.map((raper) => (
                                    <tr key={raper.id}>
                                        <td>{raper.raper_id}</td>
                                        <td>{raper.first_name} {raper.last_name}</td>
                                        <td>{raper.email}</td>
                                        <td>{raper.phone || 'N/A'}</td>
                                        <td>{raper.address || 'N/A'}</td>
                                        <td>{raper.specialization || 'N/A'}</td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(raper.id)}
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

export default RaperList;
