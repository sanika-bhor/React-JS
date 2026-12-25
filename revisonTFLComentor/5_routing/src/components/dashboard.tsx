import { Link, Outlet } from "react-router-dom";

function Dashboard()
{
    return(
        <div>
            <h2>Dashboard</h2>
            <nav>
                <Link to="reports">Reports</Link> |
                <Link to="settings">Settings</Link>
            </nav>
            <Outlet/>
        </div>
    )
}
export default Dashboard;