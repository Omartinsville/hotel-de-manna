import { useState } from "react";

const ENDPOINT = "https://script.google.com/macros/s/AKfycbz1rMkPwAQN3w2AgOTNkuWv-aUarQhNoDv32OpL0gdWRBfxyY3p2WkOmbkgVggq7IMU/exec";

export default function FeedbackForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    rating: "5",
    comment: "",
    recommend: "Yes"
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.comment) {
      setMessage("Please fill required fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        body: JSON.stringify(form)
      });

      if (!response.ok) throw new Error("Submission failed");

      setMessage("Thank you for your feedback!");
      setForm({
        name: "",
        phone: "",
        rating: "5",
        comment: "",
        recommend: "Yes"
      });
    } catch (err) {
      setMessage("Error submitting form.");
    }

    setLoading(false);
  };

  return (
    <section id="feedback">
      <h2>Leave Feedback</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone (Optional)" />

        <select name="rating" value={form.rating} onChange={handleChange}>
          {[1,2,3,4,5].map(num => (
            <option key={num} value={num}>{num} Stars</option>
          ))}
        </select>

        <textarea name="comment" value={form.comment} onChange={handleChange} placeholder="Your Comment" required />

        <div>
          <label>
            <input type="radio" name="recommend" value="Yes" checked={form.recommend==="Yes"} onChange={handleChange}/>
            Yes
          </label>
          <label>
            <input type="radio" name="recommend" value="No" checked={form.recommend==="No"} onChange={handleChange}/>
            No
          </label>
        </div>

        <button disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </section>
  );
}