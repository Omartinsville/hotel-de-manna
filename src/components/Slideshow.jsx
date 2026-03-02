import { useEffect, useState } from "react";

const images = ["https://drive.google.com/file/d/1iGDjvAo_VrimS60Cq5-ab0t3jRABOpjU/view?usp=sharing", "https://drive.google.com/file/d/1P9hjfp-g_FmPm6xNUHFU-xgw-i9GraQm/view?usp=drive_link",
    "https://drive.google.com/file/d/1yW41SJ1DoJDcUCkL39NjKPloayavg3To/view?usp=drive_link", "https://drive.google.com/file/d/1TA3lfKUaibsvdjtuJgz_9ZSIsylO7JIO/view?usp=drive_link", "https://drive.google.com/file/d/1oPuQtHdqhnXK7d6KZ0tw5Uhq1w8YkCx-/view?usp=drive_link",
    "https://drive.google.com/file/d/1gF62b0gTahv19wjcDMN3UnFA-OZwUGSe/view?usp=drive_link", "https://drive.google.com/file/d/1N-w0K7D6fYMC1zfb06aplTCTxg0FbKkg/view?usp=drive_link", "https://drive.google.com/file/d/1wgGKttBPtUNU5Pylf26bvHmUiE8ZODJ8/view?usp=drive_link",
    "https://drive.google.com/file/d/1nu6qUYToUxDGnD290CTJSIOKJO2x71wW/view?usp=drive_link", "https://drive.google.com/file/d/1F68K35PUd1CZq8shgAw065LvBCXuVYAz/view?usp=drive_link", "https://drive.google.com/file/d/1xIADCS1jbwq4yA7udst1r6s_P1TjAad8/view?usp=drive_link",
   ];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="slideshow">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          className={`slide ${i === index ? "active" : ""}`}
          alt="Hotel Interior"
        />
      ))}

      <button onClick={() => setIndex((index - 1 + images.length) % images.length)}>❮</button>
      <button onClick={() => setIndex((index + 1) % images.length)}>❯</button>

      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}