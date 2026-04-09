//Temel hata sınıflarımız
export class BaseError extends Error {
    statusCode;
    errorCode;
    isOperational;
    constructor(message, statusCode, errorCode) {
        super(message);
        this.statusCode = statusCode;
        this.errorCode = errorCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
//Kullanıcı hatalı veya eksik istek gönderdiğinde;
export class BadRequest extends BaseError {
    constructor(message = "Geçersiz/Eksik istek") {
        super(message, 400, "BAD_REQUEST");
    }
}
//Kullanıcının kimliği doğrulanamadığında;
export class Unauthorized extends BaseError {
    constructor(message = "Kimlik doğrulanamadı") {
        super(message, 401, "UNAUTHORIZED");
    }
}
//Yetki olmadığında;
export class Forbidden extends BaseError {
    constructor(message = "Bu işlem için yetkiniz yok") {
        super(message, 403, "FORBIDDEN");
    }
}
//İçerik bulunamadığında;
export class NotFound extends BaseError {
    constructor(message = "Kaynak bulunamadı") {
        super(message, 404, "NOTFOUND");
    }
}
//# sourceMappingURL=errors.js.map