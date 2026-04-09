import type { FC, SubmitEvent } from "react";
import { gigInputs } from "../../utils/constants";
import Field from "../../components/form/field";
import { useCreateGig } from "../../service/gig";

const AddGig: FC = () => {
  const { isPending, mutate } = useCreateGig();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    // packageFeatures ve packageRevision alanları string olarak gitmeli
    const packageFeatures = formData.get("packageFeatures");
    if (packageFeatures) formData.set("packageFeatures", packageFeatures.toString());

    const packageRevision = formData.get("packageRevision");
    if (packageRevision) formData.set("packageRevision", packageRevision.toString());

    // Mutate ile API'ye gönder
    mutate(formData);
  };

  return (
    <div className="container max-sm:p-5 py-5">
      <h1 className="title">Yeni Hizmet Oluştur</h1>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="grid md:grid-cols-2 gap-x-10">
          {gigInputs.map((item) => {
            // Eğer input tipi 'file' ise multiple ekle
            if (item.type === "file") {
              return (
                <Field
                  key={item.name}
                  {...item}
                  multiple // birden fazla seçime izin
                />
              );
            }
            return <Field key={item.name} {...item} />;
          })}
        </div>

        <div className="flex md:justify-center my-5">
          <button
            disabled={isPending}
            className="form-button bg-green-600 w-1/2 max-md:w-full flex justify-center disabled:opacity-75 disabled:cursor-not-allowed"
          >
            Oluştur
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddGig;