const db = require("../config/db");

exports.getStats = (req, res) => {
  const usersQuery = "SELECT COUNT(*) as total FROM users";
  const pointsQuery = "SELECT COUNT(*) as total FROM collection_points";
  const recycledQuery = "SELECT COALESCE(SUM(quantity_kg), 0) as total FROM recycling_logs";

  db.query(usersQuery, (err, usersResult) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar usuários", detail: err.message });

    db.query(pointsQuery, (err, pointsResult) => {
      if (err) return res.status(500).json({ error: "Erro ao buscar pontos", detail: err.message });

      db.query(recycledQuery, (err, recycledResult) => {
        if (err) return res.status(500).json({ error: "Erro ao buscar materiais reciclados", detail: err.message });

        const recycled = Number(recycledResult[0]?.total || 0);

        res.json({
          users: Number(usersResult[0]?.total || 0),
          points: Number(pointsResult[0]?.total || 0),
          recycled,
        });
      });
    });
  });
};