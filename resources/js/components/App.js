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
        <div className="container-fluid">
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header">
                            <h2 className="card-title text-center mb-0">
                                Laravel React Demo - Student Management System
                            </h2>
                        </div>
                        <div className="card-body">
                            {/* Navigation Tabs */}
                            <ul className="nav nav-tabs mb-4" id="mainTabs" role="tablist">
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`nav-link ${activeTab === 'students' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('students')}
                                        type="button"
                                    >
                                        Students
                                    </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`nav-link ${activeTab === 'faculties' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('faculties')}
                                        type="button"
                                    >
                                        Faculties
                                    </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`nav-link ${activeTab === 'admins' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('admins')}
                                        type="button"
                                    >
                                        Admins
                                    </button>
                                </li>
                            </ul>

                            {/* Tab Content */}
                            <div className="tab-content">
                                {activeTab === 'students' && (
                                    <div className="tab-pane fade show active">
                                        <div className="row">
                                            <div className="col-md-8">
                                                <StudentList 
                                                    students={students} 
                                                    loading={loading}
                                                    onRefresh={fetchStudents}
                                                />
                                            </div>
                                            <div className="col-md-4">
                                                <AddStudentForm onStudentAdded={fetchStudents} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'faculties' && (
                                    <div className="tab-pane fade show active">
                                        <div className="row">
                                            <div className="col-md-8">
                                                <FacultyList 
                                                    faculties={faculties} 
                                                    loading={loading}
                                                    onRefresh={fetchFaculties}
                                                />
                                            </div>
                                            <div className="col-md-4">
                                                <AddFacultyForm onFacultyAdded={fetchFaculties} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'admins' && (
                                    <div className="tab-pane fade show active">
                                        <div className="row">
                                            <div className="col-md-8">
                                                <AdminList 
                                                    admins={admins} 
                                                    loading={loading}
                                                    onRefresh={fetchAdmins}
                                                />
                                            </div>
                                            <div className="col-md-4">
                                                <AddAdminForm onAdminAdded={fetchAdmins} />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
