import express from "express";
import sqlite3 from "sqlite3";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Rutas de archivos
const dbPath = path.join(__dirname, "database.sqlite");
const seedPath = path.join(__dirname, "seed.sql");
const indexCandidates = ["index.html", "Index.html"];

// --- Crear DB si no existe ---
function createDbFromSeed(cb) {
  if (!fs.existsSync(seedPath)) {
    console.error("No encontré seed.sql en:", seedPath);
    return cb(new Error("seed.sql no encontrado"));
  }

  const seedSql = fs.readFileSync(seedPath, "utf8");
  const tmpDb = new sqlite3.Database(dbPath, (err) => {
    if (err) return cb(err);
    tmpDb.exec(seedSql, (execErr) => {
      tmpDb.close();
      cb(execErr);
    });
  });
}

if (!fs.existsSync(dbPath)) {
  console.log("database.sqlite no existe. Creando desde seed.sql ...");
  createDbFromSeed((err) => {
    if (err) console.error("Error creando DB desde seed.sql:", err);
    else console.log("Base de datos creada correctamente.");
  });
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error abriendo la DB:", err);
  } else {
    console.log("DB abierta:", dbPath);
  }
});

// Servir index explícito (maneja mayúsculas)
app.get("/", (req, res) => {
  for (const name of indexCandidates) {
    const full = path.join(__dirname, name);
    if (fs.existsSync(full)) {
      return res.sendFile(full);
    }
  }
  // Si no existe ninguno, devolver un 404 con mensaje
  res.status(404).send("No se encontró index.html (ni Index.html).");
});

// Servir todos los archivos estáticos del directorio
app.use(express.static(__dirname));

// API universal para ejecutar SQL
app.post("/query", (req, res) => {
  const raw = (req.body && req.body.query) || "";
  if (!raw || typeof raw !== "string") {
    return res.status(400).json({ error: "Falta campo 'query' en body" });
  }
  const sqlTrim = raw.trim();
  const sqlLower = sqlTrim.toLowerCase();

  // SELECT -> db.all
  if (sqlLower.startsWith("select") || sqlLower.startsWith("pragma")) {
    db.all(sqlTrim, [], (err, rows) => {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ rows });
    });
  } else {
    // cambios (run)
    db.run(sqlTrim, function (err) {
      if (err) return res.status(400).json({ error: err.message });
      // this.changes is number of rows changed/inserted/deleted (sqlite)
      res.json({ success: true, changes: this.changes != null ? this.changes : 0, lastID: this.lastID });
    });
  }
});

// Manejo básico de errores no capturados (útil para debug)
app.use((err, req, res, next) => {
  console.error("Middleware error:", err);
  res.status(500).json({ error: "Error interno del servidor" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

