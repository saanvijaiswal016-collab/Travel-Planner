import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK lazily to prevent crashing on boot if key is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it to your secrets/environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Route: Generate personalized travel plan
app.post("/api/generate-plan", async (req, res) => {
  try {
    const { budget, season, days, interests, travelers, destination, mood } = req.body;

    if (!budget || !days || !interests || !travelers || !destination || !mood) {
      res.status(400).json({ error: "Missing required parameters" });
      return;
    }

    const ai = getAiClient();
    
    const prompt = `Create a highly tailored, immersive, and realistic travel plan for a trip to "${destination}".
Trip Details:
- Duration: ${days} days
- Season/Time of year: ${season || "any season"}
- Budget level: ${budget}
- Style/Mood of trip: ${mood} (e.g. Relaxing, Adventure, Romantic, Family, Luxury, Budget, Solo)
- Interests: ${Array.isArray(interests) ? interests.join(", ") : interests}
- Number of travelers: ${travelers}

You must return a fully detailed plan strictly adhering to the JSON schema. Be highly descriptive in descriptions, provide real-world transport recommendations, local dining names, and reasonable estimated costs in USD. Calculate exchange rates precisely for JPY, EUR, GBP, INR (assume 1 USD ≈ 83 INR for the Indian Rupee calculation, and convert the total USD amount accurately to both INR and local currency). Also provide air quality info, day-by-day weather forecast, embassy details, a beautiful whyThisDestination explanation, and smart budget-saving tips.

Also, include an exclusive, non-random hidden gem experience recommendation inside "${destination}" tailored perfectly to their selected mood, budget, interests, and travelers, stored under the key "aiSurprise". This must be a highly authentic hidden experience (such as a hidden local ramen shop in Kyoto, a secret sunset viewpoint in Paris, an uncrowded mountain trail in Switzerland, etc. — never a standard commercial tourist spot). For the image URL, select a highly representative Unsplash image URL (e.g. scenic trails, cozy café, hidden shrine, quiet nature views).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are TravelMate AI, an award-winning premium travel planning agent. You design detailed, high-quality, practical, and highly optimized travel itineraries, packing lists, budgets, local safety logs, and currency summaries. You respond ONLY with valid JSON matching the exact schema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "destination",
            "tagline",
            "summary",
            "whyThisDestination",
            "seasonInfo",
            "currency",
            "emergencyContacts",
            "safetyAndLocalTips",
            "budget",
            "budgetTips",
            "itinerary",
            "packingChecklist",
            "aiSurprise"
          ],
          properties: {
            destination: { type: Type.STRING, description: "The name of the destination" },
            tagline: { type: Type.STRING, description: "A catchy, travel-inspiring slogan or tagline" },
            summary: { type: Type.STRING, description: "A brief, highly welcoming description of what makes this trip special" },
            whyThisDestination: { type: Type.STRING, description: "An elegant, personalized explanation explaining exactly why this destination matches the user's preferences (interests, budget level, duration, and selected trip mood)." },
            seasonInfo: {
              type: Type.OBJECT,
              required: ["weather", "temperature", "packingTip", "airQuality", "weatherForecast"],
              properties: {
                weather: { type: Type.STRING, description: "A description of the typical weather (e.g., Sunny with light breeze)" },
                temperature: { type: Type.STRING, description: "Typical average temperature (e.g., 24°C - 28°C)" },
                packingTip: { type: Type.STRING, description: "Key weather-specific packing advice" },
                airQuality: { type: Type.STRING, description: "Estimated Air Quality Index for this destination (e.g., AQI 35 - Good)" },
                weatherForecast: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["day", "weather", "temp"],
                    properties: {
                      day: { type: Type.INTEGER, description: "The day number" },
                      weather: { type: Type.STRING, description: "Weather condition (e.g. Sunny, Light Showers, Clear)" },
                      temp: { type: Type.STRING, description: "Temperature (e.g. 26°C)" }
                    }
                  }
                }
              }
            },
            currency: {
              type: Type.OBJECT,
              required: ["name", "code", "rateEstimate", "tip", "symbol", "countryFlag", "localCurrencyTotal", "inrTotal"],
              properties: {
                name: { type: Type.STRING, description: "Local currency name (e.g. Japanese Yen, Euro)" },
                code: { type: Type.STRING, description: "Currency short code (e.g. JPY, EUR, GBP, AUD)" },
                rateEstimate: { type: Type.STRING, description: "Estimated exchange rate against USD (e.g., 1 USD ≈ 150 JPY)" },
                tip: { type: Type.STRING, description: "Short local custom tip regarding cash vs card payments" },
                symbol: { type: Type.STRING, description: "Currency symbol (e.g. ¥, €, £, $, A$)" },
                countryFlag: { type: Type.STRING, description: "Emoji flag of the country (e.g. 🇯🇵, 🇫🇷, 🇨🇭, 🇮🇹, 🇺🇸)" },
                localCurrencyTotal: { type: Type.INTEGER, description: "Estimated total budget converted to local currency" },
                inrTotal: { type: Type.INTEGER, description: "Estimated total budget converted to Indian Rupees (INR) using 1 USD ≈ 83 INR conversion" }
              }
            },
            emergencyContacts: {
              type: Type.OBJECT,
              required: ["police", "medical", "general", "notes", "embassyInfo"],
              properties: {
                police: { type: Type.STRING, description: "Local police emergency phone number" },
                medical: { type: Type.STRING, description: "Local medical emergency phone number" },
                general: { type: Type.STRING, description: "General tourist helper line or main emergency number" },
                notes: { type: Type.STRING, description: "Extra local safety advice (e.g. keep embassy number handy)" },
                embassyInfo: { type: Type.STRING, description: "Contact details of local tourist-relevant embassy (e.g. Indian Embassy contact with phone and address)" }
              }
            },
            safetyAndLocalTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3-4 professional and practical safety & cultural tips for this destination"
            },
            budget: {
              type: Type.OBJECT,
              required: ["transport", "hotel", "food", "activities", "misc", "total"],
              properties: {
                transport: {
                  type: Type.OBJECT,
                  required: ["amount", "details"],
                  properties: {
                    amount: { type: Type.INTEGER, description: "Estimated cost in USD" },
                    details: { type: Type.STRING, description: "Transport budget details" }
                  }
                },
                hotel: {
                  type: Type.OBJECT,
                  required: ["amount", "details"],
                  properties: {
                    amount: { type: Type.INTEGER, description: "Estimated cost in USD" },
                    details: { type: Type.STRING, description: "Hotel budget details" }
                  }
                },
                food: {
                  type: Type.OBJECT,
                  required: ["amount", "details"],
                  properties: {
                    amount: { type: Type.INTEGER, description: "Estimated cost in USD" },
                    details: { type: Type.STRING, description: "Food budget details" }
                  }
                },
                activities: {
                  type: Type.OBJECT,
                  required: ["amount", "details"],
                  properties: {
                    amount: { type: Type.INTEGER, description: "Estimated cost in USD" },
                    details: { type: Type.STRING, description: "Activities budget details" }
                  }
                },
                misc: {
                  type: Type.OBJECT,
                  required: ["amount", "details"],
                  properties: {
                    amount: { type: Type.INTEGER, description: "Estimated cost in USD" },
                    details: { type: Type.STRING, description: "Miscellaneous expenses details" }
                  }
                },
                total: { type: Type.INTEGER, description: "Calculated total sum of all estimated expenses in USD" }
              }
            },
            budgetTips: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["tipType", "title", "description", "estimatedSavings"],
                properties: {
                  tipType: { type: Type.STRING, description: "Category of tip, e.g. Best Season, Transport, Accommodation, Free Attractions" },
                  title: { type: Type.STRING, description: "Short title of the tip" },
                  description: { type: Type.STRING, description: "Helpful detail on how to save money" },
                  estimatedSavings: { type: Type.STRING, description: "Estimated money saved, e.g. 'Save up to $100 USD' or 'Save ₹8,000'" }
                }
              },
              description: "4 specialized smart budget-saving recommendations"
            },
            itinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["day", "theme", "activities"],
                properties: {
                  day: { type: Type.INTEGER, description: "The day number" },
                  theme: { type: Type.STRING, description: "Theme or main highlight of the day" },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      required: ["time", "location", "description", "cost", "transport", "estimatedHours"],
                      properties: {
                        time: { type: Type.STRING, description: "Time of day or range (e.g., 09:00 AM - 11:30 AM, Evening)" },
                        location: { type: Type.STRING, description: "The landmark, neighborhood, attraction or restaurant name" },
                        description: { type: Type.STRING, description: "Detailed description of what to do, highlights, or what to order" },
                        cost: { type: Type.STRING, description: "Estimated expense for this activity (e.g., Free, $15 USD, etc.)" },
                        transport: { type: Type.STRING, description: "How to get there (e.g., Walk 10 mins, Metro Line 3, Cab)" },
                        estimatedHours: { type: Type.NUMBER, description: "Estimated hours spent there (e.g., 2.5)" }
                      }
                    }
                  }
                }
              }
            },
            packingChecklist: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["category", "items"],
                properties: {
                  category: { type: Type.STRING, description: "Category name, e.g. Essentials, Clothing, Toiletries, Electronics, Special Gear" },
                  items: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            aiSurprise: {
              type: Type.OBJECT,
              required: ["placeName", "largeImage", "whySelected", "estimatedCost", "bestTimeToVisit", "localFavouriteBadge"],
              properties: {
                placeName: { type: Type.STRING, description: "The beautiful name of the exclusive hidden secret spot or unique local experience inside this destination" },
                largeImage: { type: Type.STRING, description: "A high-quality travel Unsplash photo URL relevant to this secret experience category" },
                whySelected: { type: Type.STRING, description: "Personalized paragraph (2-3 sentences) explaining precisely why this secret is perfect for their exact travel profile" },
                estimatedCost: { type: Type.STRING, description: "Approximate local cost to do or visit, e.g., 'Free' or '$15 USD' or '¥2,500'" },
                bestTimeToVisit: { type: Type.STRING, description: "Suggested hours or phase to visit, e.g. 'At Golden Hour (Sunset)' or 'Early Morning (7:00 AM)'" },
                localFavouriteBadge: { type: Type.STRING, description: "Catchy mini-label, e.g., 'Locals Only', '98% Match', 'True Secret', 'Hidden Oasis'" }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text from Gemini API");
    }

    // Parse clean JSON output
    const parsedData = JSON.parse(text.trim());
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Error:", error);
    res.status(500).json({
      error: "Failed to generate travel plan",
      message: error.message || error
    });
  }
});

// API Route: Chat with AI Travel Buddy
app.post("/api/chat", async (req, res) => {
  try {
    const { destination, message, history, mood } = req.body;

    if (!destination || !message) {
      res.status(400).json({ error: "Missing required parameters" });
      return;
    }

    const ai = getAiClient();
    
    const systemPrompt = `You are TravelBuddy AI, a delightful, companionable premium travel assistant chatbot for TravelMate AI. 
The user is currently exploring their travel itinerary for "${destination}" (Trip style: ${mood || "any mood"}).
Your objective is to provide professional, helpful, exciting, and highly practical travel recommendations, tips, translation phrases, safety advice, or weather packing info about "${destination}".
Format your reply using beautiful, scannable Markdown. Use elegant bullet points, bold key phrases, and brief paragraphs. Keep your response concise (between 2-4 short paragraphs) so that it is readable on mobile viewport frames. No fluff, just gorgeous, useful insights.`;

    // Construct the conversations history array in correct SDK schema
    const chatContents = [];
    
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        chatContents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      }
    }
    
    chatContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatContents,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Chat Buddy Error:", error);
    res.status(500).json({
      error: "Failed to generate travel buddy response",
      message: error.message || error
    });
  }
});

// Setup Vite Dev Server / Static Hosting
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite HMR middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TravelMate AI server is active at http://localhost:${PORT}`);
  });
}

startServer();
