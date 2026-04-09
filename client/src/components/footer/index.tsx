import type { FC } from "react";

const Footer: FC = () => {
	return (
		<footer className="w-full border-t p-5 border-zinc-500 shadow-sm ">
			<p className="max text-center text-zinc-700">
				&copy; {new Date().getFullYear()}{" "}
				<span className="font-bold text-xl">ℳ</span>DKod. Tüm hakları saklıdır.
				<br></br>
				<i>Bu proje yalnızca eğitim amacıyla geliştirilmiş bir klon uygulamasıdır.</i>
			</p>
		</footer>
	);
};

export default Footer;
