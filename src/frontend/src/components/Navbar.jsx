import "../styles/home.css";

export default function Navbar({ currentPage, setPage }) {
  const isAuthenticated = Boolean(localStorage.getItem("token"));
  const userData = JSON.parse(localStorage.getItem("user") || "null");
  const fullName = userData?.name || "Usuário";
  const userName = fullName
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  const userPhoto = userData?.photo ? `data:image/jpeg;base64,${userData.photo}` : null;

  const menuItems = isAuthenticated
    ? [
        { id: "home", label: "Início" },
        { id: "mapa", label: "Pontos de Coleta" },
        { id: "recycling-dashboard", label: "Registrar Reciclagem" },
        { id: "ranking", label: "Ranking" },
      ]
    : [
        { id: "home", label: "Início" },
        { id: "mapa", label: "Pontos de Coleta" },
      ];

  const handleMenuClick = (item) => {
    if (!isAuthenticated && (item.id === "home" || item.id === "mapa")) {
      setPage(item.id);
      return;
    }

    if (item.id === "ranking") {
      localStorage.setItem("settingsTab", "ranking");
      setPage("settings");
      return;
    }

    if (!isAuthenticated) {
      setPage("login");
      return;
    }

    setPage(item.id);
  };

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => setPage("home")} style={{ cursor: 'pointer' }}>
        <span className="nav-logo-icon" aria-hidden="true">♻️</span>
        <h2>EcoRecicla</h2>
      </div>

      <ul>
        {menuItems.map((item) => (
          <li
            key={item.id}
            className={
              item.id === "ranking"
                ? currentPage === "settings" && localStorage.getItem("settingsTab") === "ranking"
                  ? "active"
                  : ""
                : currentPage === item.id
                ? "active"
                : ""
            }
            onClick={() => handleMenuClick(item)}
          >
            {item.label}
          </li>
        ))}
      </ul>

      {isAuthenticated ? (
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            onClick={() => setPage("settings")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
            }}
          >
            <span style={{
              color: "black",
              fontSize: "14px",
              fontWeight: "600",
              whiteSpace: "nowrap"
            }}>
              {userName}
            </span>

            <button
              className="nav-button"
              style={{
                padding: "0",
                background: userPhoto ? "transparent" : "#f0f6f0",
                border: userPhoto ? "2px solid #e8f0e8" : "none",
                borderRadius: "8px",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                flexShrink: 0
              }}
            >
              {userPhoto ? (
                <img
                  src={userPhoto}
                  alt="perfil"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                "👤"
              )}
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button
            onClick={() => setPage("login")}
            style={{
              background: "transparent",
              border: "1px solid #1b9a3d",
              color: "#1b9a3d",
              borderRadius: "10px",
              padding: "10px 16px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Entrar
          </button>
          <button
            onClick={() => setPage("register")}
            style={{
              background: "#1b9a3d",
              border: "none",
              color: "#fff",
              borderRadius: "10px",
              padding: "10px 16px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Cadastrar
          </button>
        </div>
      )}
    </nav>
  );
}