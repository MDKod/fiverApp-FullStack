import type { UserType } from "./index.ts";

//Express içerisindeki Request interface'inin tipini güncelle
declare global {
	namespace Express {
		interface Request {
			user: UserType;
		}
	}
}
