import catchAsync from "../utils/catch-async.js";
import { Forbidden } from "../utils/errors.js";
import uploadToCloud from "../utils/upload-to-cloud.js";
import { Gig } from "../models/gig.model.js";
export const createGig = catchAsync(async (req, res, next) => {
    //İsteği atan kullanıcı satıcı hesabı değilse hata döndür
    if (!req.user.isSeller)
        return next(new Forbidden());
    //Dosyaların tipini tanımla
    const files = req.files;
    //Kapak fotoğrafını cloudinary.e yükle
    const coverImage = await uploadToCloud(next, files.coverImage[0].path, "8-gig", 900, 600, "image");
    //Diğer fotoğrafları cloudinary'e yüklemek için istekleri oluştur
    const promises = files.images.map((image) => uploadToCloud(next, image.path, "8-gig", 900, 600, "image"));
    //Oluşturulan sorguları aynı anda çalıştır
    const images = await Promise.all(promises);
    //Cloud a yüklenen resimlerin url'lerini body e ekle
    req.body.coverImage = coverImage.secure_url;
    req.body.images = images.map((image) => image.secure_url);
    //Özellikler metnini dizye çevir
    req.body.packageFeatures = req.body.packageFeatures.split(",");
    //Yeni hizmet belgesi oluştur
    const savedGig = await Gig.create({ ...req.body, user: req.user._id });
    //Client.a cevap gönder
    res.status(201).json({ message: "Hizmet başarıyla oluşturuldu", data: savedGig });
});
export const getAllGigs = catchAsync(async (req, res, next) => {
    res.status(200).json({ message: "Başarılı" });
});
export const getOneGig = catchAsync(async (req, res, next) => {
    res.status(200).json({ message: "Başarılı" });
});
export const deleteGig = catchAsync(async (req, res, next) => {
    res.status(200).json({ message: "Başarılı" });
});
//# sourceMappingURL=gig.controller.js.map