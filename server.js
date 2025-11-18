import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Node.js");
});

app.post("/api/transform", (req, res) => {
  const { sentence } = req.body;
  if (!sentence) {
    return res.status(400).json({ error: "sentence is required" });
  }

  const wordsLowerCase = sentence.toLowerCase().split(" ");
  const unique = new Set(wordsLowerCase);
  const unique_words = Array.from(unique);
  //   console.log(wordsLowerCase);
  //   console.log(unique);
  //   console.log(unique_words);

  const reversedSentence = sentence.split(" ").reverse().join(" ");
  //   console.log(reversedSentence);
  res.json({
    words_count: wordsLowerCase.length,
    unique_words: unique_words,
    reversed_sentence: reversedSentence,
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running : http://localhost:${PORT}`);
});
