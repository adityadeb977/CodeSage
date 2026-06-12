import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ReviewDetails = () => {
  const { id } = useParams();

  const [review, setReview] = useState(null);

  useEffect(() => {
    const fetchReview = async () => {
      const res = await fetch(
        `http://localhost:5000/reviews/${id}`
      );

      const data = await res.json();

      setReview(data);
    };

    fetchReview();
  }, [id]);

  if (!review) {
    return <div>Loading...</div>;
  }

  return (
  <div className="min-h-screen bg-gray-950 text-white p-6">
    <div className="max-w-5xl mx-auto">

      <h1 className="text-4xl font-bold mb-6">
        Review Details
      </h1>

      {/* Score */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
        <h2 className="text-lg text-gray-400">
          Code Quality Score
        </h2>

        <div className="text-5xl font-bold text-blue-400 mt-2">
          {review.score}/100
        </div>

        <div className="w-full bg-gray-800 rounded-full h-3 mt-4">
          <div
            className="bg-blue-500 h-3 rounded-full"
            style={{ width: `${review.score}%` }}
          />
        </div>
      </div>

      {/* Language */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6">
        <h2 className="text-xl font-semibold">
          Language
        </h2>

        <p className="text-gray-300 mt-2">
          {review.language}
        </p>
      </div>

      {/* Code */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">
          Source Code
        </h2>

        <pre className="overflow-x-auto whitespace-pre-wrap text-gray-300">
          {review.code}
        </pre>
      </div>

      {/* Bugs */}
      <div className="bg-gray-900 border border-red-500 rounded-xl p-4 mb-4">
        <h2 className="font-bold text-red-400">
          🔴 Bugs
        </h2>

        <p>{review.bugs}</p>
      </div>

      {/* Performance */}
      <div className="bg-gray-900 border border-yellow-500 rounded-xl p-4 mb-4">
        <h2 className="font-bold text-yellow-400">
          🟡 Performance Issues
        </h2>

        <p>{review.performance}</p>
      </div>

      {/* Best Practices */}
      <div className="bg-gray-900 border border-blue-500 rounded-xl p-4 mb-4">
        <h2 className="font-bold text-blue-400">
          🔵 Best Practices
        </h2>

        <p>{review.bestPractices}</p>
      </div>

      {/* Improvements */}
      <div className="bg-gray-900 border border-green-500 rounded-xl p-4">
        <h2 className="font-bold text-green-400">
          🟢 Suggested Improvements
        </h2>

        <p>{review.improvements}</p>
      </div>

    </div>
  </div>
);
};

export default ReviewDetails;