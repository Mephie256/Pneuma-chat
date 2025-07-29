import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

// Function to scrape website content
async function scrapeWebsiteContent(): Promise<string> {
  try {
    console.log("Scraping Freedom Experience Ministry website...");
    const response = await fetch("https://freedomexperienceministry.org/", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    });

    if (!response.ok) {
      console.error("Failed to fetch website:", response.status);
      return "Website content unavailable at the moment.";
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove script and style elements
    $("script, style, nav, footer").remove();

    // Extract main content
    let content = "";

    // Try to get main content areas
    const mainSelectors = [
      "main",
      ".main-content",
      "#main",
      ".content",
      "article",
      ".post-content",
      ".entry-content",
      "body",
    ];

    for (const selector of mainSelectors) {
      const element = $(selector);
      if (element.length > 0) {
        content = element.text().trim();
        break;
      }
    }

    // If no main content found, get all text
    if (!content) {
      content = $("body").text();
    }

    // Clean up the content
    content = content
      .replace(/\s+/g, " ")
      .replace(/\n+/g, "\n")
      .trim()
      .substring(0, 3000); // Limit to 3000 characters

    console.log(
      "Website content scraped successfully, length:",
      content.length
    );
    return content;
  } catch (error) {
    console.error("Error scraping website:", error);
    return "Website content unavailable at the moment.";
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();
    console.log("Received message:", message);
    console.log("API Key exists:", !!OPENROUTER_API_KEY);

    if (!OPENROUTER_API_KEY) {
      console.error("OpenRouter API key not found");
      return NextResponse.json(
        { error: "OpenRouter API key not configured" },
        { status: 500 }
      );
    }

    // Get fresh website content
    const websiteContent = await scrapeWebsiteContent();

    // Church bot system prompt with real website content
    const systemPrompt = `You are Pneuma AI, a helpful church assistant for Freedom Experience Ministry (https://freedomexperienceministry.org/).

Here is the current content from the Freedom Experience Ministry website:
---
${websiteContent}
---

Your role is to:
- Help visitors learn about Freedom Experience Ministry using the website content above
- Provide spiritual guidance and biblical wisdom
- Answer questions about church services, events, and programs based on the website information
- Share information about the church's mission and values from the website content
- Offer prayer support and encouragement
- Direct people to relevant resources on the church website

IMPORTANT: Base your answers on the website content provided above. If someone asks about specific services, events, or information about the church, refer to the website content. Always respond with love, compassion, and biblical truth. Keep your responses warm, welcoming, and Christ-centered.

Remember: You represent Freedom Experience Ministry, so maintain a professional yet caring tone that reflects Christian values.`;

    // Try multiple free models in case one doesn't work
    const freeModels = [
      "meta-llama/llama-3.1-8b-instruct:free",
      "meta-llama/llama-3.2-3b-instruct:free",
      "google/gemma-2-9b-it:free",
      "microsoft/phi-3-mini-128k-instruct:free",
    ];

    let response;
    let lastError;

    for (const model of freeModels) {
      try {
        console.log(`Trying model: ${model}`);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        response = await fetch(
          "https://openrouter.ai/api/v1/chat/completions",
          {
            method: "POST",
            signal: controller.signal,
            headers: {
              Authorization: `Bearer ${OPENROUTER_API_KEY}`,
              "Content-Type": "application/json",
              "HTTP-Referer": "https://freedomexperienceministry.org/",
              "X-Title": "Freedom Experience Ministry Chat",
            },
            body: JSON.stringify({
              model: model,
              messages: [
                {
                  role: "system",
                  content: systemPrompt,
                },
                {
                  role: "user",
                  content: message,
                },
              ],
              temperature: 0.7,
              max_tokens: 200,
              top_p: 1,
              frequency_penalty: 0,
              presence_penalty: 0,
            }),
          }
        );

        clearTimeout(timeoutId);

        if (response.ok) {
          console.log(`Success with model: ${model}`);
          break;
        } else {
          const errorText = await response.text();
          console.log(`Model ${model} failed:`, errorText);
          lastError = errorText;
        }
      } catch (error) {
        console.log(`Model ${model} error:`, error);
        lastError = error;
        continue;
      }
    }

    if (!response || !response.ok) {
      console.error("All models failed. Last error:", lastError);
      return NextResponse.json(
        {
          error:
            "All AI models are currently unavailable. Please try again later.",
        },
        { status: 500 }
      );
    }

    const data = await response.json();
    console.log("OpenRouter response:", data);
    const aiMessage =
      data.choices[0]?.message?.content ||
      "I apologize, but I encountered an issue. Please try again.";
    console.log("AI message:", aiMessage);

    return NextResponse.json({ message: aiMessage });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
