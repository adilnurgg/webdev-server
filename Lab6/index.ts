import mongoose from "mongoose";

export default function Lab6(app) {
  app.get("/lab6/mongo-status", (req, res) => {
    if (!process.env.DATABASE_CONNECTION_STRING) {
      res.json({
        mongo: false,
        database: "not configured",
        note: "DATABASE_CONNECTION_STRING is not set.",
      });
      return;
    }
    const connected = mongoose.connection.readyState === 1;
    res.json({
      mongo: connected,
      database: connected ? mongoose.connection.name : "disconnected",
      note: connected
        ? "Connected to MongoDB."
        : "DATABASE_CONNECTION_STRING is set, but the server is not connected.",
    });
  });
}
