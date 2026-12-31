import "../App.css";

function SideBar() {
    return (
        <aside className="sidebar">
            <h2>MaxCompany</h2>

            <nav>
                <p>Dashboard</p>
                <p>Employees</p>
                <p>Departments</p>
                <p>Settings</p>
            </nav>

            <div className="sidebar-footer">
                Employee Management System
            </div>
        </aside>
    );
}

export default SideBar;