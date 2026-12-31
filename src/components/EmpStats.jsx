import "../App.css";

function EmpStats({ employees }) {

    const totalEmployees = employees.length;

    const fullTimeEmployees = employees.filter(
        (employee) => employee.type === "Full-time"
    ).length;

    const departments = new Set(
        employees.map((employee) => employee.department)
    ).size;

    const locations = new Set(
        employees.map((employee) => employee.location)
    ).size;

    return (
        <section className="emp-stats">

            <div className="stat-card">
                <h3>Total Employees</h3>
                <p>{totalEmployees}</p>
            </div>

            <div className="stat-card">
                <h3>Full-time Employees</h3>
                <p>{fullTimeEmployees}</p>
            </div>

            <div className="stat-card">
                <h3>Departments</h3>
                <p>{departments}</p>
            </div>

            <div className="stat-card">
                <h3>Locations</h3>
                <p>{locations}</p>
            </div>

        </section>
    );
}

export default EmpStats;