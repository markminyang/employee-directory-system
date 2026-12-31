
import { useState, useEffect } from "react";

import SideBar from "./components/SideBar";
import Header from "./components/Header";
import EmpStats from "./components/EmpStats";
import EmpDirectory from "./components/EmpDirectory";
import EmpForm from "./components/EmpForm";

import "./App.css";

const initialEmployees = [
    {
        id: 1,
        name: "John Kalule",
        position: "Software Developer",
        department: "IT",
        location: "Kampala",
        type: "Full-time",
        email: "john@maxcompany.com"
    },
    {
        id: 2,
        name: "Simon Ngobi",
        position: "HR Manager",
        department: "Human Resources",
        location: "Nairobi",
        type: "Full-time",
        email: "simon@maxcompany.com"
    },
    {
        id: 3,
        name: "Kasule Timothy",
        position: "Accountant",
        department: "Finance",
        location: "Kampala",
        type: "Full-time",
        email: "timothy@maxcompany.com"
    },
    {
        id: 4,
        name: "Mary Nakibuka",
        position: "Marketing Officer",
        department: "Marketing",
        location: "Melbourne",
        type: "Part-time",
        email: "mary@maxcompany.com"
    }
];

function App() {

    const [employees, setEmployees] = useState(initialEmployees);

    const [search, setSearch] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);

    // Save employee records whenever they change
    useEffect(() => {
        localStorage.setItem("employees", JSON.stringify(employees));
    }, [employees]);

    // Search employees by name or position
    const searchedEmployees = employees.filter((employee) => {
        return (
            employee.name.toLowerCase().includes(search.toLowerCase()) ||
            employee.position.toLowerCase().includes(search.toLowerCase())
        );
    });

    // Add employee
    function addEmployee(employee) {
        setEmployees([...employees, employee]);
    }

    // Update employee
    function updateEmployee(updatedEmployee) {
        setEmployees(
            employees.map((employee) =>
                employee.id === updatedEmployee.id
                    ? updatedEmployee
                    : employee
            )
        );
    }

    // Delete employee
    function deleteEmployee(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (confirmDelete) {
            setEmployees(
                employees.filter((employee) => employee.id !== id)
            );
        }
    }

    // Open employee editing form
    function editEmployee(employee) {
        setEditingEmployee(employee);
        setShowForm(true);
    }

    // Close form
    function closeForm() {
        setShowForm(false);
        setEditingEmployee(null);
    }

    return (
        <div className="app-layout">

            <SideBar />

            <main className="main-content">

                <Header
                    search={search}
                    setSearch={setSearch}
                />

                <EmpStats employees={employees} />

                <div className="add-employee-section">
                    <button onClick={() => setShowForm(true)}>
                        + Add Employee
                    </button>
                </div>

                <EmpDirectory
                    employees={searchedEmployees}
                    departmentFilter={departmentFilter}
                    setDepartmentFilter={setDepartmentFilter}
                    deleteEmployee={deleteEmployee}
                    editEmployee={editEmployee}
                />

                {showForm && (
                    <EmpForm
                        addEmployee={addEmployee}
                        editingEmployee={editingEmployee}
                        updateEmployee={updateEmployee}
                        closeForm={closeForm}
                    />
                )}

            </main>

        </div>
    );
}

export default App;
