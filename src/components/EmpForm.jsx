import { useState, useEffect } from "react";
import "../App.css";

function EmpForm({ addEmployee, editingEmployee, updateEmployee, closeForm }) {

    const [name, setName] = useState("");
    const [position, setPosition] = useState("");
    const [department, setDepartment] = useState("");
    const [location, setLocation] = useState("");
    const [type, setType] = useState("Full-time");
    const [email, setEmail] = useState("");

    useEffect(() => {
        if (editingEmployee) {
            setName(editingEmployee.name);
            setPosition(editingEmployee.position);
            setDepartment(editingEmployee.department);
            setLocation(editingEmployee.location);
            setType(editingEmployee.type);
            setEmail(editingEmployee.email);
        }
    }, [editingEmployee]);

    function handleSubmit(e) {
        e.preventDefault();

        const employee = {
            id: editingEmployee ? editingEmployee.id : Date.now(),
            name,
            position,
            department,
            location,
            type,
            email
        };

        if (editingEmployee) {
            updateEmployee(employee);
        } else {
            addEmployee(employee);
        }

        closeForm();
    }

    return (
        <div className="form-overlay">
            <form className="employee-form" onSubmit={handleSubmit}>

                <h2>
                    {editingEmployee ? "Edit Employee" : "Add Employee"}
                </h2>

                <label>Full Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label>Position</label>
                <input
                    type="text"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    required
                />

                <label>Department</label>
                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                >
                    <option value="">Select department</option>
                    <option>IT</option>
                    <option>Human Resources</option>
                    <option>Finance</option>
                    <option>Marketing</option>
                    <option>Operations</option>
                </select>

                <label>Location</label>
                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                />

                <label>Employment Type</label>
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                </select>

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <div className="form-buttons">
                    <button type="submit">
                        {editingEmployee ? "Update Employee" : "Save Employee"}
                    </button>

                    <button type="button" className="cancel-btn" onClick={closeForm}>
                        Cancel
                    </button>
                </div>

            </form>
        </div>
    );
}

export default EmpForm;