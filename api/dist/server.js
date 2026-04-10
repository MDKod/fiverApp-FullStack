import { config } from "./config/environment.js";
import mongoose from "mongoose";
import express from "express";
import authRoutes from "./routes/auth.routes.js";
import gigRoutes from "./routes/gig.routes.js";
import { NotFound } from "./utils/errors.js";
import errorHandler from "./middlewares/error-handler.js";
import cookieParser from "cookie-parser";
import { globalLimiter } from "./utils/rate-limit.js";
import cors from "cors";
//Veritabanı bağlantısımız var.
mongoose
    .connect(config.MONGO_URI)
    .then(() => console.log(" 💚 MongoDB'ye Bağlandı"))
    .catch(() => console.log("🙅🏻‍♀️ Veritabanına Bağlanamadı"));
//Express uyg.oluşturuyoruz.
const app = express();
//Middleware.leri tanımlıyoruz.
app.use(cors({ origin: config.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
//Route.ları tanımlıyoruz.
app.use("/api/auth", authRoutes);
app.use("/api/gigs", globalLimiter, gigRoutes);
//404 route.u
app.use((req, res, next) => next(new NotFound()));
//Global hata mw
app.use(errorHandler);
//Api.ın çalışacağı portu belirliyoruz.
app.listen(config.PORT, () => console.log(`Server 🩵 ${config.PORT} portunu dinlemeye başladı`));
//# sourceMappingURL=server.js.map