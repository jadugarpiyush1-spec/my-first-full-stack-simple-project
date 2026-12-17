import express from "express";

const app = express();
const port = process.env.PORT || 3000;
const jokes = {
  joke1: "Why did the scarecrow get promoted? He was outstanding in his field.",
  joke2: "Why do programmers prefer dark mode? Because light attracts bugs.",
  joke3: "What did one wall say to the other? I'll meet you at the corner.",
};

app.get("/", (_req, res) => {
  res.send("Backend is running");
});

app.get("/jokes", (_req, res) => {
  res.json(jokes);
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
