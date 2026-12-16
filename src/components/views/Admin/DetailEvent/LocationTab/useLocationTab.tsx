import { DELAY } from "@/constants/list.constants";
import useDebounce from "@/hooks/useDebounce";
import categoryService from "@/services/category.service";
import eventService from "@/services/event.service";
import { yupResolver } from "@hookform/resolvers/yup";
import { DateValue } from "@internationalized/date";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const schemaUpdateLocation = yup.object().shape({
  isOnline: yup.string().required("Please select online or offline status"),
  address: yup.string().required("Please enter your address"),
  region: yup.string().required("Please select region"),
  latitude: yup.string().required("Please enter latitude"),
  longitude: yup.string().required("Please enter longitude"),
});

const useLocationTab = () => {
  const debounde = useDebounce();

  const {
    control: controlUpdateLocation,
    handleSubmit: handleSubmitUpdateLocation,
    formState: { errors: errorsUpdateLocation },
    reset: resetUpdateLocation,
    setValue: setValueUpdateLocation,
  } = useForm({
    resolver: yupResolver(schemaUpdateLocation),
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

  return {
    controlUpdateLocation,
    handleSubmitUpdateLocation,
    errorsUpdateLocation,
    resetUpdateLocation,
    setValueUpdateLocation,

    handleSearchRegion,
    dataRegion,
    searchRegency,
  };
};

export default useLocationTab;
function debounce(arg0: () => void, DELAY: any) {
  throw new Error("Function not implemented.");
}
