const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5000",
    /\.vercel\.app$/
];

const corsOptions = {
    origin: allowedOrigins,
    credentials: true
};

module.exports = { allowedOrigins, corsOptions };
