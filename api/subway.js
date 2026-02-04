export default async function handler(req, res) {
  res.status(200).json({
    status: "ok",
    message: "Subway API proxy is working"
  });
}
