import categoryService from "@/services/category.service";
import { ICategory } from "@/types/Category";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { ToasterContext } from "@/contexts/ToasterContext";
import { useContext, useState } from "react";
import useMediaHandling from "@/hooks/useMediaHandling";
import { DateValue, getLocalTimeZone, now } from "@internationalized/date";
import { useRouter } from "next/router";
import eventService from "@/services/event.service";
import useDebounce from "@/hooks/useDebounce";
import { DELAY } from "@/constants/list.constants";
import { toDateStandard } from "@/utils/date";
import { IEvent, IEventForm } from "@/types/Event";
import { address } from "framer-motion/client";

const schema = yup.object().shape({
  name: yup.string().required("Please enter name"),
  slug: yup.string().required("Please enter slug"),
  category: yup.string().required("Please select category"),
  startDate: yup.mixed<DateValue>().required("Please select start date"),
  endDate: yup.mixed<DateValue>().required("Please select end date"),
  isPublish: yup.string().required("Please select publication status"),
  isFeatured: yup.string().required("Please select featured status"),
  description: yup.string().required("Please enter description"),
  isOnline: yup.string().required("Please select online or offline status"),
  region: yup.string().required("Please select region"),
  latitude: yup.string().required("Please enter latitude"),
  longitude: yup.string().required("Please enter longitude"),
  banner: yup.mixed<FileList | string>().required("Please upload a banner"),
  address: yup.string().required("Please input address"),
});
const useAddEventModal = () => {
  const { setToaster } = useContext(ToasterContext);
  const router = useRouter();
  const debounce = useDebounce();
  const {
    isPendingMutateUploadFile,
    isPendingMutateDeleteFile,
    handleUploadFile,
    handleDeleteFile,
  } = useMediaHandling();

  const {
    control,
    handleSubmit: handleSubmitForm,
    formState: { errors },
    reset,
    watch,
    getValues,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const preview = watch("banner");
  const fileUrl = getValues("banner");

  setValue("startDate", now(getLocalTimeZone()));
  setValue("endDate", now(getLocalTimeZone()));

  const handleUploadBanner = (
    files: FileList,
    onChange: (files: FileList | undefined) => void,
  ) => {
    handleUploadFile(files, onChange, (fileUrl: string | undefined) => {
      if (fileUrl) {
        setValue("banner", fileUrl);
      }
    });
  };

  const handleDeleteBanner = (
    onChange: (files: FileList | undefined) => void,
  ) => {
    handleDeleteFile(fileUrl, () => onChange(undefined));
  };

  const handleOnClose = (onClose: () => void) => {
    handleDeleteFile(fileUrl, () => {
      reset();
      onClose();
    });
  };

  const { data: dataCategory } = useQuery({
    queryKey: ["Categories"],
    queryFn: () => categoryService.getCategories(),
    enabled: true,
  });

  const [searchRegency, setSearchRegency] = useState("");

  const { data: dataRegion } = useQuery({
    queryKey: ["region", searchRegency],
    queryFn: () => eventService.searchLocationByRegency(`${searchRegency}`),
    enabled: searchRegency !== "",
  });

  const handleSearchRegion = (region: string) => {
    debounce(() => setSearchRegency(region), DELAY);
  };

  const addEvent = async (payload: IEvent) => {
    const res = await eventService.addEvent(payload);
    return res;
  };

  const {
    mutate: mutateAddEvent,
    isPending: isPendingMutateAddEvent,
    isSuccess: isSuccessMutateAddEvent,
  } = useMutation({
    mutationFn: addEvent,
    onError: (error) => {
      setToaster({
        type: "error",
        message: error.message,
      });
    },
    onSuccess: (data) => {
      setToaster({
        type: "success",
        message: "Event added successfully",
      });
      reset();
    },
  });

  const handleAddEvent = (data: IEventForm) => {
    const payload = {
      ...data,
      startDate: toDateStandard(data.startDate!),
      endDate: toDateStandard(data.endDate!),
      location: {
        address: `${data.address}`,
        region: `${data.region}`,
        coordinates: [Number(data.latitude), Number(data.longitude)],
      },
      banner: data.banner,
    };
    mutateAddEvent(payload);
  };

  return {
    control,
    errors,
    reset,
    handleSubmitForm,
    handleAddEvent,
    isPendingMutateAddEvent,
    isSuccessMutateAddEvent,
    handleUploadBanner,
    isPendingMutateUploadFile,
    preview,
    handleDeleteBanner,
    isPendingMutateDeleteFile,
    handleOnClose,
    dataCategory,
    handleSearchRegion,
    dataRegion,
    searchRegency,
  };
};
export default useAddEventModal;
