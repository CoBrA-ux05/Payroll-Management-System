import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="bg-light vh-100 border-end">
      <div className="p-3">
        <h5 className="mb-3">Programs</h5>
        <div className="list-group">
          <NavLink to="/Department" className={({isActive}) => "list-group-item list-group-item-action" + (isActive ? " active" : "")}>Department Management</NavLink>
          <NavLink to="/Employee" className={({isActive}) => "list-group-item list-group-item-action" + (isActive ? " active" : "")}>Employee Management</NavLink>
          <NavLink to="/Attendance" className={({isActive}) => "list-group-item list-group-item-action" + (isActive ? " active" : "")}>Attendance Management</NavLink>
          <NavLink to="/Salary" className={({isActive}) => "list-group-item list-group-item-action" + (isActive ? " active" : "")}>Salary Management</NavLink>
          <NavLink to="/Payment" className={({isActive}) => "list-group-item list-group-item-action" + (isActive ? " active" : "")}>Payment Management</NavLink>          
          {/* <NavLink to="/Leave" className={({isActive}) => "list-group-item list-group-item-action" + (isActive ? " active" : "")}>Leave Application</NavLink>         */}
          <NavLink
  to="/logout"
  className={({ isActive }) =>
    "list-group-item list-group-item-action" + (isActive ? " active" : "")
  }
>
  Logout
</NavLink>
          </div>
      </div>
    </aside>
  );
}

export default Sidebar;