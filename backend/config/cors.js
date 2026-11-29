const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5000",
    "https://real-time-collaborative-code-editor-8qkq.onrender.com",
    /\.vercel\.app$/
];

const corsOptions = {
    origin: allowedOrigins,
    credentials: true
};

module.exports = { allowedOrigins, corsOptions };
