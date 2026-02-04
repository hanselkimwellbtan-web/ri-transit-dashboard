export default async function handler(req, res) {
  try {
    const response = await fetch("REAL_MTA_API_URL_HERE");
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch subway data" });
  }
}
