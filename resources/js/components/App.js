import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StudentList from './StudentList';
import FacultyList from './FacultyList';
import AdminList from './AdminList';
import AddStudentForm from './AddStudentForm';
import AddFacultyForm from './AddFacultyForm';
import AddAdminForm from './AddAdminForm';

// Configure axios base URL
axios.defaults.baseURL = '/api/v1';

function App() {
    const [activeTab, setActiveTab] = useState('students');
    const [students, setStudents] = useState([]);
    const [faculties, setFaculties] = useState([]);
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch data functions
    const fetchStudents = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/students');
            setStudents(response.data.data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
        setLoading(false);
    };

    const fetchFaculties = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/faculties');
            setFaculties(response.data.data);
        } catch (error) {
            console.error('Error fetching faculties:', error);
        }
        setLoading(false);
    };

    const fetchAdmins = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/admins');
            setAdmins(response.data.data);
        } catch (error) {
            console.error('Error fetching admins:', error);
        }
        setLoading(false);
    };

    // Load data on component mount
    useEffect(() => {
        fetchStudents();
    }, []);

    // Handle tab change and load appropriate data
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        if (tab === 'students' && students.length === 0) {
            fetchStudents();
        } else if (tab === 'faculties' && faculties.length === 0) {
            fetchFaculties();
        } else if (tab === 'admins' && admins.length === 0) {
            fetchAdmins();
        }
    };

    return (
        <div className="container">
            <div className="card mt-4">
                <div className="card-header d-flex align-items-center justify-content-between">
                    <div>
                        <h2 className="card-title mb-0">Student Management</h2>
                        <div className="text-muted small">Manage students, faculties and admins</div>
                    </div>
                    <div>
                        <div className="btn-group" role="group" aria-label="Tabs">
                            <button className={`btn btn-sm ${activeTab === 'students' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => handleTabChange('students')}>Students</button>
                            <button className={`btn btn-sm ${activeTab === 'faculties' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => handleTabChange('faculties')}>Faculties</button>
                            <button className={`btn btn-sm ${activeTab === 'admins' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => handleTabChange('admins')}>Admins</button>
                        </div>
                    </div>
                </div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-lg-8 mb-3">
                            {activeTab === 'students' && (
                                <StudentList
                                    students={students}
                                    loading={loading}
                                    onRefresh={fetchStudents}
                                />
                            )}

                            {activeTab === 'faculties' && (
                                <FacultyList
                                    faculties={faculties}
                                    loading={loading}
                                    onRefresh={fetchFaculties}
                                />
                            )}

                            {activeTab === 'admins' && (
                                <AdminList
                                    admins={admins}
                                    loading={loading}
                                    onRefresh={fetchAdmins}
                                />
                            )}
                        </div>
                        <div className="col-lg-4">
                            <div className="card p-3">
                                <h5 className="mb-3">Quick Actions</h5>
                                {activeTab === 'students' && <AddStudentForm onStudentAdded={fetchStudents} />}
                                {activeTab === 'faculties' && <AddFacultyForm onFacultyAdded={fetchFaculties} />}
                                {activeTab === 'admins' && <AddAdminForm onAdminAdded={fetchAdmins} />}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
