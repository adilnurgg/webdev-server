import mongoose from "mongoose";

export default function Lab6(app) {
  app.get("/lab6/status", (req, res) => {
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
