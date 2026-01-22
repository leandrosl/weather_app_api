const express = require("express");
const routes = require("./routes");

function createApp() {
  const app = express();

  app.set("trust proxy", true);

  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  app.use("/api", routes);

  // 404 route
  app.use((request, response) => {
    return response.status(404).json({
      error: "NOT_FOUND",
      message: "Route not found",
      path: request.originalUrl,
    });
  });

  app.use((error, request, response, next) => {
    const status = Number(error.status || error.statusCode || 500);

    return response.status(status).json({
      error: error.code || "INTERNAL_SERVER_ERROR",
      message: error.message || "Unexpected error",
      details: error.details || undefined,
    });
  });

  return app;
}

module.exports = createApp;
