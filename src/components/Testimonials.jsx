import { useEffect, useState } from "react";

const ENDPOINT = "https://script.google.com/macros/s/AKfycbz1rMkPwAQN3w2AgOTNkuWv-aUarQhNoDv32OpL0gdWRBfxyY3p2WkOmbkgVggq7IMU/exec?action=get";

export default function Testimonials() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(ENDPOINT)
      .then(res => res.json())
      .then(res => {
        const filtered = res
          .filter(item => item.rating >= 4 && item.recommend === "Yes")
          .sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp))
          .slice(0,5);

        setData(filtered);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading testimonials...</p>;
  if (!data.length) return <p>No testimonials yet.</p>;

  return (
    <section id="testimonials">
      <h2>Guest Testimonials</h2>
      <div className="testimonial-grid">
        {data.map((item, i) => (
          <div key={i} className="card">
            <h4>{item.name}</h4>
            <p>{"⭐".repeat(item.rating)}</p>
            <p>{item.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}