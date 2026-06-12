// pages/History.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const History = () => {
  const [reviews, setReviews] = useState([]);
  const user = JSON.parse(
  localStorage.getItem("codesageUser")
);
useEffect(() => {
  const fetchReviews = async () => {

    const user = JSON.parse(
      localStorage.getItem("codesageUser")
    );

    if (!user) return;

    const res = await fetch(
      `http://localhost:5000/history/${user.email}`
    );

    const data = await res.json();

    setReviews(data);
  };

  fetchReviews();
}, []);
if (!user) {
  return (
    <div className="p-6 text-white">
      Please login to view history.
    </div>
  );
}
  return (
    
  <div className="min-h-screen bg-gray-950 text-white p-6">

    <h1 className="text-4xl font-bold mb-6">
      Review History
    </h1>
     <p className="text-gray-400">
    {user.email}
  </p>
<p className="text-gray-400 mb-6">
  Total Reviews: {reviews.length}
</p>
    <div className="space-y-4">

      {reviews.map((review) => (

        <div
          key={review._id}
          className="bg-gray-900 border border-gray-800 rounded-xl p-4"
        >

          <h2 className="text-xl font-semibold">
            {review.language.toUpperCase()}
          </h2>

          <p className="text-gray-400">
            Score: {review.score}/100
          </p>
          <Link
  to={`/reviews/${review._id}`}
  className="text-blue-400 hover:text-blue-300"
>
  View Details
</Link>

        </div>

      ))}

    </div>

  </div>
);
};

export default History;