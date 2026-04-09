import type { Request, Response, NextFunction } from "express";
import catchAsync from "../utils/catch-async.js";
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import uploadToCloud from "../utils/upload-to-cloud.js";
import { Unauthorized } from "../utils/errors.js";
import jwt from "jsonwebtoken";
import { config, isProduction } from "../config/environment.js";
//Kayıt ol
const register = catchAsync(
	async (req: Request, res: Response, next: NextFunction): Promise<void> => {
		//Şifreyi önce hash.leyip sonra salt.luyoruz.
		const hashedPass: string = bcrypt.hashSync(req.body.password, 12);

		//Yüklenen fotoğrafa erişmek için;
		const image = await uploadToCloud(
			next,
			req.file!.path,
			"8-avatars",
			200,
			200,
			"image",
		);
		console.log("return edilen", image);

		//Kullanıcıyı veritabanına kaydediyoruz.
		const newUser = await User.create({
			...req.body,
			password: hashedPass,
			profilePicture: image.secure_url,
		});

		//Client.a cevap gönderiyoruz.
		res.json({ message: "Hesabınız oluşturuldu", user: newUser });
	},
);

//Giriş yap.
const login = catchAsync(
	async (req: Request, res: Response, next: NextFunction): Promise<void> => {
		//İsmine göre kullanıcıyı ara
		const user = await User.findOne({ $or:[{username: req.body.username},{email:req.body.email}] });

		//Kullanıcı bulunamazsa
		if (!user) return next(new Unauthorized("Giriş bilgileri hatalı"));

		//Veri tabanındaki hash. ile body bölümündeki şifreyi karşılaştır
		const isPassCorrect = bcrypt.compareSync(req.body.password, user.password);

		//Şifre yanlış ise;
		if (!isPassCorrect) return next(new Unauthorized("Giriş bilgileri hatalı"));

		//JWT token.ı oluştur
		const token = jwt.sign(
			{ id: user._id, isSeller: user.isSeller },
			config.JWT_SECRET,
			{ expiresIn: config.JWT_EXPIRES },
		);

		//Client.a cevap gönderiyoruz.
		res
			.cookie("token", token, {
				httpOnly: true,
				secure: isProduction,
				sameSite:"lax",
				expires:new Date(Date.now() + 30 * 24 * 3600 * 1000),//30 günün milisaniye cinsinden karşılığı
			})
			.json({ message: "Oturum açıldı",user });
	},
);

//Çıkış yap
const logout = catchAsync(
	async (req: Request, res: Response, next: NextFunction): Promise<void> => {
		//Client.a cevap gönderiyoruz.
		res.clearCookie("token").status(200).json({ message: "Oturum kapatıldı." });
	},
);

//Profili getir
const profile = catchAsync(
	async (req: Request, res: Response, next: NextFunction): Promise<void> => {
		//Client.a cevap gönderiyoruz.
		res.json({ message: "Profil alındı" ,user:req.user});
	},
);
export { register, login, logout, profile };
