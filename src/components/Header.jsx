import "../App.css";

function Header({ search, setSearch }) {
    return (
        <header className="header">
            <div>
                <h1>Employee Directory</h1>
                <p>Manage your employees and company records.</p>
            </div>

            <input
                type="text"
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </header>
    );
}

export default Header;