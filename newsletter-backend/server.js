// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

// POST route for newsletter subscription
app.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email) return res.status(400).json({ error: "Email is required" });

  try {
    const data = await resend.emails.send({
      from: "CAPTEC Newsletter <onboarding@resend.dev>", // use your verified sender
      to: email,
      subject: "🎉 Welcome to CAPTEC Newsletter!",
      html: `<h2>Thanks for subscribing!</h2>
             <p>You'll now receive updates on our community impact, events, and projects.</p>`,
    });

    console.log("Email sent:", data);
    res.json({ message: "Subscription successful!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
