import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://v2.jokeapi.dev/joke/Any";

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.post("/submit", async (req, res) => {
  const input = req.body.word;
  try {
    const result = await axios.get(API_URL);
    const content = {
      setup: result.data.setup,
      delivery: result.data.delivery,
      joke: result.data.joke,
    };
    res.render("index.ejs", { content });
    // console.log(result.data);
  } catch (error) {
    res.render("index.ejs", { content: error.response.data });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
