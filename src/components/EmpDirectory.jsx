import "../App.css";

function EmpDirectory({
    employees,
    departmentFilter,
    setDepartmentFilter,
    deleteEmployee,
    editEmployee
}) {

    const filteredEmployees = employees.filter((employee) => {
        return departmentFilter === "" ||
            employee.department === departmentFilter;
    });

    return (
        <section className="directory">

            <div className="directory-heading">
                <div>
                    <h2>Our Employees</h2>
                    <p>View and manage company employees.</p>
                </div>

                <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                >
                    <option value="">All Departments</option>
                    <option>IT</option>
                    <option>Human Resources</option>
                    <option>Finance</option>
                    <option>Marketing</option>
                    <option>Operations</option>
                </select>
            </div>

            <div className="employee-grid">

                {filteredEmployees.length === 0 ? (
                    <p className="empty-message">No employees found.</p>
                ) : (
                    filteredEmployees.map((employee) => (

                        <div className="employee-card" key={employee.id}>

                            <div className="employee-card-top"></div>

                            <div className="employee-avatar">
                                {employee.name.charAt(0).toUpperCase()}
                            </div>

                            <div className="employee-info">
                                <h3>{employee.name}</h3>
                                <p>{employee.position}</p>

                                <div className="employee-details">
                                    <span>{employee.department}</span>
                                    <span>{employee.location}</span>
                                    <span>{employee.type}</span>
                                </div>

                                <p className="employee-email">
                                    {employee.email}
                                </p>

                                <div className="employee-actions">
                                    <button onClick={() => editEmployee(employee)}>
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteEmployee(employee.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>

                        </div>

                    ))
                )}

            </div>

        </section>
    );
}

export default EmpDirectory;