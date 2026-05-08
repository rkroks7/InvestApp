import express from "express";
import axios from "axios";

const router = express.Router();

/* ✅ Define type */
type GNewsArticle = {
  id?: string;
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  publishedAt?: string;
  source?: {
    name?: string;
  };
};

router.get("/market-news", async (req, res) => {
  try {
    const response = await axios.get(
      "https://gnews.io/api/v4/search",
      {
        params: {
          q: "stock market india",
          lang: "en",
          country: "in",
          max: 10,
          apikey: process.env.GNEWS_API_KEY,
        },
      }
    );

    /* ✅ FIXED TYPES HERE */
    const cleanedArticles = (response.data.articles || []).map(
      (a: GNewsArticle, i: number) => ({
        id: a.id || i.toString(),
        title: a.title || "No title",
        description: a.description || "",
        url: a.url || "#",
        image: a.image || null,
        publishedAt: a.publishedAt || null,
        source: a.source?.name || "Unknown",
      })
    );

    res.json({
      success: true,
      articles: cleanedArticles,
    });

  } catch (error: unknown) {
    /* ✅ SAFE ERROR HANDLING */
    if (error instanceof Error) {
      console.error("News API Error:", error.message);
    } else {
      console.error("News API Error:", error);
    }

    res.status(500).json({
      success: false,
      message: "Failed to fetch news",
    });
  }
});

export default router;