import mongoose from "mongoose";
export declare const Gig: mongoose.Model<{
    description: string;
    user: mongoose.Types.ObjectId;
    title: string;
    reviewCount: number;
    starCount: number;
    category: string;
    coverImage: string;
    images: string[];
    packageTitle: string;
    packageDescription: string;
    packagePrice: number;
    packageFeatures: string[];
    packageDuration: number;
    packageRevision: number;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    description: string;
    user: mongoose.Types.ObjectId;
    title: string;
    reviewCount: number;
    starCount: number;
    category: string;
    coverImage: string;
    images: string[];
    packageTitle: string;
    packageDescription: string;
    packagePrice: number;
    packageFeatures: string[];
    packageDuration: number;
    packageRevision: number;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    versionKey: false;
    timestamps: true;
    toJSON: {
        transform: (doc: any, ret: any) => any;
    };
}> & Omit<{
    description: string;
    user: mongoose.Types.ObjectId;
    title: string;
    reviewCount: number;
    starCount: number;
    category: string;
    coverImage: string;
    images: string[];
    packageTitle: string;
    packageDescription: string;
    packagePrice: number;
    packageFeatures: string[];
    packageDuration: number;
    packageRevision: number;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    versionKey: false;
    timestamps: true;
    toJSON: {
        transform: (doc: any, ret: any) => any;
    };
}, {
    description: string;
    user: mongoose.Types.ObjectId;
    title: string;
    reviewCount: number;
    starCount: number;
    category: string;
    coverImage: string;
    images: string[];
    packageTitle: string;
    packageDescription: string;
    packagePrice: number;
    packageFeatures: string[];
    packageDuration: number;
    packageRevision: number;
} & mongoose.DefaultTimestampProps, any, {
    [path: string]: mongoose.SchemaDefinitionProperty<undefined, any, any>;
} | {
    [x: string]: mongoose.SchemaDefinitionProperty<any, any, any> | undefined;
}, {
    description: string;
    user: mongoose.Types.ObjectId;
    title: string;
    reviewCount: number;
    starCount: number;
    category: string;
    coverImage: string;
    images: string[];
    packageTitle: string;
    packageDescription: string;
    packagePrice: number;
    packageFeatures: string[];
    packageDuration: number;
    packageRevision: number;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    description: string;
    user: mongoose.Types.ObjectId;
    title: string;
    reviewCount: number;
    starCount: number;
    category: string;
    coverImage: string;
    images: string[];
    packageTitle: string;
    packageDescription: string;
    packagePrice: number;
    packageFeatures: string[];
    packageDuration: number;
    packageRevision: number;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=gig.model.d.ts.map