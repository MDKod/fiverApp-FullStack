import rateLimit from "express-rate-limit";
//Rate-limit 
export const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
});
export const authLimiter = rateLimit({
    windowMs: 5 * 60 * 1000, //5 dk.milisaniyeye çevrilmiş hali
    max: 10, //10 deneme hakkı
});
//# sourceMappingURL=rate-limit.js.map