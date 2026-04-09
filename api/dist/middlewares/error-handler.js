import { BaseError } from "../utils/errors.js";
import { isDevelopment } from "../config/environment.js";
const errorHandler = (err, req, res, next) => {
    if (!(err instanceof BaseError)) {
        console.log("❌ Bilinmeyen Hata", err);
        err = new BaseError("Beklenmeyen bir hata oluştu", 500, "INTERNAL_SERVER_ERROR");
    }
    //Client.a gönderilecek yanıtı hazırlıyoruz.Bunların tipini types.dosyasında(index.ts)yazdık.
    const response = {
        status: "error",
        message: err.message,
        code: err.errorCode,
    };
    //Geliştirme modundaysak hataya stack bilgisi ekliyoruz.
    /* Production’da stack gösterilmeme sebepleri🔒:Güvenlik riski olabilir/Server dosya yapısı ortaya çıkabilir./
Hacker’lar için ipucu oluşturabilir*/
    if (isDevelopment) {
        response.stack = err.stack;
    }
    //Client.a cevap gönder
    res.status(err.statusCode).json(response);
};
export default errorHandler;
//# sourceMappingURL=error-handler.js.map