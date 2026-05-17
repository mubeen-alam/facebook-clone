import MenuItem from "./MenuItem";

function Sidebar() {
  return (
    <aside className="sidebar">
      <MenuItem title="Home" />
      <MenuItem title="Friends" />
      <MenuItem title="Videos" />
      <MenuItem title="Marketplace" />
      <MenuItem title="Events" />
      <MenuItem title="Saved" />
    </aside>
  );
}

export default Sidebar;