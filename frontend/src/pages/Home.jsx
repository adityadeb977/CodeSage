import React from 'react'
import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import LoginButton from "../components/LoginButton";
const Home = () => {
      const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refactoredCode, setRefactoredCode] = useState("");
  const [user, setUser] = useState(null);
  useEffect(() => {
  const savedUser =
    localStorage.getItem("codesageUser");

  if (savedUser) {
    setUser(JSON.parse(savedUser));
  }
}, []);
  const handleReview = async () => {
  try {
    setLoading(true);

    const res = await fetch("http://localhost:5000/preview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  language,
  code,
  email: user?.email,
}),
    });

    const data = await res.json();

    setReview(data);

  } catch (error) {
    console.error(error);

    setReview({
      score: 0,
      bugs: "Failed to connect to AI service.",
      performance: "",
      bestPractices: "",
      improvements: "",
    });

  } finally {
    setLoading(false);
  }
};
const handleRefactor = async () => {
  try {
    setLoading(true);

    const res = await fetch(
      "http://localhost:5000/refactor",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language,
          code,
        }),
      }
    );

    const data = await res.json();

    setRefactoredCode(data.refactoredCode);

  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(refactoredCode);
    alert("Code copied successfully!");
  } catch (error) {
    console.error(error);
  }
};
const getScoreColor = (score) => {
  if (score >= 90) return "text-green-400";
  if (score >= 70) return "text-yellow-400";
  return "text-red-400";
};

const getScoreLabel = (score) => {
  if (score >= 90) return "Excellent";
  if (score >= 70) return "Good";
  return "Needs Improvement";
};
  return (

  <div className="min-h-screen bg-gray-950 text-white">
    <div className="max-w-[1400px] mx-auto p-6">


 <div className="flex justify-between items-center mb-6">

  <div>
    <h1 className="text-4xl font-bold">
      CodeSage
    </h1>

    <p className="text-gray-400">
      AI Powered Code Reviewer
    </p>
  </div>

  {user ? (
  <div className="flex items-center gap-3">

    <img
      src={user.picture}
      alt="profile"
      className="w-10 h-10 rounded-full"
    />

    <div>
      <p className="font-semibold">
        {user.name}
      </p>

      <p className="text-xs text-gray-400">
        {user.email}
      </p>
    </div>
<button
    onClick={() => {
      localStorage.removeItem("codesageUser");
      setUser(null);
    }}
    className="bg-red-600 px-3 py-1 rounded"
  >
    Logout
  </button>
  </div>
) : (
  <LoginButton setUser={setUser} />
)}

</div>
  <select
    className="w-full bg-gray-900 text-white border border-gray-800 rounded-lg p-3"
    value={language}
    onChange={(e) => setLanguage(e.target.value)}
  >
    <option value="javascript">Javascript</option>
    <option value="java">Java</option>
    <option value="python">Python</option>
    <option value="cpp">C++</option>
  </select>

  <div className="flex gap-4 mt-6">

    {/* Left Side - Editor */}
    <div className="w-1/2">
      <Editor
        value={code}
        onChange={(value) => setCode(value || "")}
        height="70vh"
        language={language}
        theme="vs-dark"
      />
    </div>

    {/* Right Side - Review */}
    <div className="w-1/2 h-[70vh] overflow-y-auto">

      <h2 className="text-2xl font-bold mb-4">
        🤖 AI Review
      </h2>

      {!review && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400">
            Paste your code and click Review Code to get
            feedback from your AI senior developer.
          </p>
        </div>
      )}

      {review && (
        <div className="space-y-4">

          {/* Score Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-2">
              Code Quality Score
            </h3>

            <div className={`text-4xl font-bold ${getScoreColor(review.score)}`}>
  {review.score}/100
</div>

<p className="mt-2 text-gray-400">
  {getScoreLabel(review.score)}
</p>

            <div className="w-full bg-gray-800 rounded-full h-3 mt-4">
              <div
                className="bg-blue-500 h-3 rounded-full"
                style={{ width: `${review.score}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-900 border border-red-500 rounded-xl p-4">
            <h2>🔴 Bugs</h2>
            <p>{review.bugs}</p>
          </div>

          <div className="bg-gray-900 border border-yellow-500 rounded-xl p-4">
            <h2>🟡 Performance Issues</h2>
            <p>{review.performance}</p>
          </div>

          <div className="bg-gray-900 border border-blue-500 rounded-xl p-4">
            <h2>🔵 Best Practices</h2>
            <p>{review.bestPractices}</p>
          </div>

          <div className="bg-gray-900 border border-green-500 rounded-xl p-4">
            <h2>🟢 Suggested Improvements</h2>
            <p>{review.improvements}</p>
          </div>

        </div>
      )}
    </div>
  </div>

  {/* Buttons */}
  <div className="flex gap-4 mt-4">

    <button
      disabled={loading || !code.trim()}
      onClick={handleReview}
      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
    >
      {loading ? (
  <span className="flex items-center gap-2">
    <span className="animate-spin">⚙️</span>
    Reviewing...
  </span>
) : (
  "Review Code"
)}
    </button>

    <button
      disabled={loading || !code.trim()}
      onClick={handleRefactor}
      className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition"
    >
      Refactor Code
    </button>

  </div>

  {/* Refactored Code Output */}
 {refactoredCode && (
  <div className="mt-6">

    <h2 className="text-2xl font-bold mb-4">
      🔄 Refactoring Comparison
    </h2>

    <div className="grid grid-cols-2 gap-4">

      {/* Original Code */}
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
        <h3 className="font-bold mb-3 text-red-400">
          Original Code
        </h3>

        <pre className="whitespace-pre-wrap overflow-x-auto">
          {code}
        </pre>
      </div>

      {/* Refactored Code */}
      <div className="bg-gray-900 border border-green-500 rounded-xl p-4">

        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-green-400">
            Refactored Code
          </h3>

          <button
            onClick={handleCopy}
            className="px-3 py-1 bg-green-600 rounded-lg"
          >
            Copy
          </button>
        </div>

        <pre className="whitespace-pre-wrap overflow-x-auto">
          {refactoredCode}
        </pre>

      </div>

    </div>

  </div>
)}

</div>
<footer className="mt-16 text-center text-gray-500">
  Built with React, Node.js, MongoDB and Gemini AI
</footer>

  </div>
);

}

export default Home