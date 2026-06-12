require("dotenv").config();
const Review = require("./models/Review");
const express= require('express');
const cors=require('cors');
const { GoogleGenAI }= require("@google/genai");
const connectDB = require("./config/db");
connectDB();
const app=express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI(
    {
        apiKey:process.env.GEMINI_API_KEY,
    }
);
app.post('/preview',async (req,res)=>{
    const {language,code,email}=req.body;

const prompt = `
You are a senior software engineer.

Review the following ${language} code.

Return ONLY a valid JSON object.

Format:

{
  "score": 0,
  "bugs": "",
  "performance": "",
  "bestPractices": "",
  "improvements": ""
}
  Rules:
- score must be between 0 and 100
- evaluate code quality, readability, maintainability, and performance


Do not include markdown.
Do not include explanations outside the JSON.
Do not wrap the JSON in \`\`\`.

Code:
${code}
`;
  const response=await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  })
  console.log(response.text);
  const reviewText=response.text;
  const review=JSON.parse(reviewText);
  await Review.create({
    email,
  language,
  code,

  score: review.score,

  bugs: review.bugs,

  performance: review.performance,

  bestPractices: review.bestPractices,

  improvements: review.improvements,
});
  res.json(review);
    
})
app.get("/reviews", async (req, res) => {
  try {
    const reviews = await Review.find()
      .sort({ createdAt: -1 });

    res.json(reviews);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch reviews",
    });
  }
});
app.get("/reviews/:id", async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        error: "Review not found",
      });
    }

    res.json(review);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch review",
    });
  }
});
app.post("/refactor", async (req, res) => {
  try {
    const { language, code } = req.body;

   const prompt = `
You are a senior software engineer.

Refactor the following ${language} code.

IMPORTANT:
- Return ONLY the code.
- Do NOT use markdown.
- Do NOT use triple backticks.
- Do NOT write explanations.
- Do NOT write the language name.
- Output raw code only.

Code:
${code}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      refactoredCode: response.text,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to refactor code",
    });
  }
});
app.get("/history/:email", async (req, res) => {
  try {
    const reviews = await Review.find({
      email: req.params.email,
    }).sort({ createdAt: -1 });

    res.json(reviews);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch history",
    });
  }
});
app.listen(5000,()=>{
    console.log("Server running on port 5000");
});