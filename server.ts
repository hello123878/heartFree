import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: DeepSeek Analysis
  app.post("/api/analyze", async (req, res) => {
    const { input, systemInstruction, schema } = req.body;
    const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

    if (!DEEPSEEK_API_KEY) {
      return res.status(500).json({ error: "DEEPSEEK_API_KEY is not configured" });
    }

    try {
      const response = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${DEEPSEEK_API_KEY}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [
            { role: "system", content: systemInstruction + "\nIMPORTANT: You must return a valid JSON object." },
            { role: "user", content: input },
          ],
          response_format: { type: "json_object" },
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error("DeepSeek API Error Status:", response.status, errorData);
        return res.status(response.status).json({ error: `DeepSeek API error: ${response.status}`, details: errorData });
      }

      const data = await response.json();
      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error("Invalid response format from DeepSeek");
      }
      const result = JSON.parse(data.choices[0].message.content);
      res.json(result);
    } catch (error) {
      console.error("DeepSeek API error:", error);
      res.status(500).json({ error: "分析失败，请检查 API Key 是否正确配置或余额是否充足。" });
    }
  });

  // Mock Auth Routes
  app.post("/api/auth/login", (req, res) => {
    const { phone, code, type } = req.body;
    // Mock successful login
    res.json({
      success: true,
      token: "mock-jwt-token",
      user: {
        id: "user-123",
        phone: phone || "WeChatUser",
        name: type === 'wechat' ? "微信用户" : "手机用户",
      },
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
