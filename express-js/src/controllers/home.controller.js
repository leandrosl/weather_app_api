function pingApi(request, response) {
  return response.status(200).json({
    status: "ok",
    message: "pong",
    timestamp: new Date().toISOString(),
  });
}

module.exports = {
  pingApi
};
