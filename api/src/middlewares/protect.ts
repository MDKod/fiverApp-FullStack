import type { Request, Response, NextFunction } from "express";
import { Forbidden } from "../utils/errors.js";
import jwt from "jsonwebtoken";
import { config } from "../config/environment.js";
import User from "../models/user.model.js";

//Client.tan gelen jwt token üzerinden kullanıcının kimliğini doğrulayacak middleware
//Eğer token geçerliyse sonraki adıma geçmeye izin verilmeli
//Eğer tokn geçersizse yetkilendirme hatası fırlatılmalı

const protect = async (
	req: Request,
	res: Response,
	next: NextFunction,
): Promise<void> => {
	//Çerezlerle gelen token.a eriş
	const token = req.cookies.token;

	//Token yoksa hata fırlat
	if (!token) return next(new Forbidden());

	//Token varsa geçerli mi konrtrol et
	let payload: any;
    try {
        payload= jwt.verify(token,config.JWT_SECRET);
    } catch (error) {
        throw new Forbidden();
        
    }

			//Token geçerliyse kullanıcı hesabını veritabanında ara
			const user = await User.findById(payload.id);

			//Kullanıcı hesabı silindiyse
			if (!user) return next(new Forbidden("Bu hesap artık kullanım dışı"));

			//Kullanıcı bilgilerini bu mw.den sonra çalışacak fonksiyona aktar
			(req.user as any) = user;
		


	//Sonraki adıma devam et
	next();
};
export default protect;
