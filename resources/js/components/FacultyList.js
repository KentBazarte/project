import React from 'react';
import axios from 'axios';

function FacultyList({ faculties, loading, onRefresh }) {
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
                                        <td>{faculty.faculty_id}</td>
                                        <td>{faculty.first_name} {faculty.last_name}</td>
                                        <td>{faculty.email}</td>
                                        <td>{faculty.department}</td>
                                        <td>{faculty.phone || 'N/A'}</td>
                                        <td>{faculty.office_location || 'N/A'}</td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(faculty.id)}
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

export default FacultyList;
