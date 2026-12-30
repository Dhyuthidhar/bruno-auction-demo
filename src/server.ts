import { randomUUID } from "node:crypto";
import express from "express";

// Everything lives in memory, so each start begins with the same seed data.
// The user, password and lots are all made up.
const demoUser = { username: "demo", password: "demo-password" };
const token = randomUUID(); // a new token on every start
const lots = new Map([
  ["1", { id: "1", title: "Vintage desk lamp", highestBid: 100 }],
  ["2", { id: "2", title: "Wooden chess set", highestBid: 50 }],
]);

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body ?? {};
  if (username !== demoUser.username || password !== demoUser.password) {
    res.status(401).json({ error: "Wrong username or password" });
    return;
  }
  res.json({ token });
});

app.get("/lots/:id", (req, res) => {
  const lot = lots.get(req.params.id);
  if (!lot) {
    res.status(404).json({ error: "Lot not found" });
    return;
  }
  res.json(lot);
});

app.post("/lots/:id/bids", (req, res) => {
  if (req.headers.authorization !== `Bearer ${token}`) {
    res.status(401).json({ error: "Missing or invalid token" });
    return;
  }
  const lot = lots.get(req.params.id);
  if (!lot) {
    res.status(404).json({ error: "Lot not found" });
    return;
  }
  const amount = req.body?.amount;
  if (typeof amount !== "number") {
    res.status(400).json({ error: "Amount must be a number" });
    return;
  }
  // The main rule: a bid must be higher than the current highest bid.
  if (amount <= lot.highestBid) {
    res.status(409).json({ error: "Bid too low", highestBid: lot.highestBid });
    return;
  }
  lot.highestBid = amount;
  res.status(201).json(lot);
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, (error) => {
  if (error) throw error; // for example, the port is already in use
  console.log(`Auction demo API on http://localhost:${port}`);
});
