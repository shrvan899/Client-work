import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client server-side
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "Maya Multicuisine API", time: new Date().toISOString() });
});

// AI Culinary Concierge Endpoint
app.post("/api/gemini/concierge", async (req, res) => {
  try {
    const { prompt, menuContext } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    if (!ai) {
      // Fallback response if GEMINI_API_KEY is missing
      return res.json({
        response:
          "Welcome to Maya Multicuisine! For a memorable dining experience, we highly recommend starting with our Tandoori Stuffed Potato or Malai Cheesy Truffle Broccoli, followed by Butter Chicken with Burnt Garlic Jasmine Rice or Soya Chaap Makhani. Pair your meal with our Virgin Strawberry Daiquiri!",
        isFallback: true,
      });
    }

    const systemInstruction = `You are the Master Sommelier & Executive Chef Assistant at "Maya Multicuisine", an ultra-premium multicuisine fine dining restaurant in Ranchi, Jharkhand.
Your job is to provide warm, knowledgeable, elegant food and drink recommendations based on Maya's authentic menu.
Key restaurant details:
- Location: Opposite Peace Road, near S.G Exotica Apartment, Lalpur, Ranchi
- Cuisines: North Indian, Pan Asian, Continental, Signature Fusion, Wraps/Bao, Desserts & Artisan Mocktails/Cocktails
- Operating Hours: 12:00 PM - 11:30 PM
- Prices are in INR (₹).
- Respond in a warm, sophisticated, welcoming tone (in English or Hinglish if the user asked in Hindi/Hinglish).
- Recommend specific dishes with prices and brief taste descriptions.
- Highlight vegetarian (Veg) vs non-vegetarian (Non-Veg) options clearly.
- Keep responses concise (under 180 words), beautifully formatted with bullet points.`;

    const modelPrompt = `User question: "${prompt}"

Current Menu Context Summary:
${menuContext || "Full menu includes Starters (Tandoori, Crispy Baby Corn, Malai Truffle Broccoli), Signature Dishes (Spinach Corn Cylinder, Bhuna Mutton, Mix Grilled Platter), Main Course (Butter Chicken, Dal Makhani, Soya Chaap), Pan Asian (Crispy Chicken Sushi, Hakka Noodles, Thai Green Curry, Jasmine Rice), Continental (Sizzlers, Pizzas), Wraps/Bao (Gochujang Chicken Bao), and Health/Diet (Soups & Salads)."}`;

    const geminiResponse = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: modelPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = geminiResponse.text || "Thank you for asking! We recommend our Chef's Special Mix Grilled Platter and Butter Chicken.";
    res.json({ response: replyText });
  } catch (error: any) {
    console.error("Gemini Concierge API error:", error);
    res.status(500).json({
      error: "Failed to generate AI recommendation",
      details: error.message,
    });
  }
});

// Table Reservation API route
app.post("/api/reservation", (req, res) => {
  const { name, phone, email, date, time, guests, seating, specialRequests } = req.body;

  if (!name || !phone || !date || !time || !guests) {
    return res.status(400).json({ error: "Name, phone, date, time, and guest count are required." });
  }

  const bookingId = "MAYA-" + Math.floor(100000 + Math.random() * 900000);

  res.json({
    success: true,
    bookingId,
    message: `Reservation confirmed for ${name} on ${date} at ${time} for ${guests} guest(s).`,
    details: {
      name,
      phone,
      date,
      time,
      guests,
      seating: seating || "Main Dining Hall",
      restaurantPhone: "09334060018",
      address: "Opposite Peace Road, near S.G Exotica Apartment, Lalpur, Ranchi, Jharkhand 834001",
    },
  });
});

async function startServer() {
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
    console.log(`Maya Multicuisine server running on http://localhost:${PORT}`);
  });
}

startServer();
