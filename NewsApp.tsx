import { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  image_url: string;
  summary: string;
  url: string;
  published_at: string;
}

export default function NewsApp() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then((res) => setArticles(res.data.results))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Tin tức vũ trụ</h2>
      <div style={{ display: "grid", gap: "20px" }}>
        {articles.map((a) => (
          <div
            key={a.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: 8,
              padding: 10,
              maxWidth: 600,
            }}
          >
            <img
              src={a.image_url}
              alt={a.title}
              style={{ width: "100%", borderRadius: 8 }}
            />
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
            <p>
              <a href={a.url} target="_blank">
                Đọc bài gốc
              </a>
            </p>
            <small>Ngày đăng: {new Date(a.published_at).toLocaleDateString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
