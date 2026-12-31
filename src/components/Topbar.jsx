export default function Topbar({ crumb, onToggleMenu }) {
  return (
    <div className="top">
      <div>
        <button className="mobile" id="menu" onClick={onToggleMenu}>
          ☰
        </button>
        <span className="crumb">
          R24 / <b id="crumb">{crumb}</b>
        </span>
      </div>
      <div className="topright">
        <span className="pill">B.Tech · Machine Learning Lab</span>
        <div className="avatar">ML</div>
      </div>
    </div>
  );
}
