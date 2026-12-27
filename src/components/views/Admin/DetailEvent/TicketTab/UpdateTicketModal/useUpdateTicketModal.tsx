import categoryService from "@/services/category.service";
import { ICategory } from "@/types/Category";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { ToasterContext } from "@/contexts/ToasterContext";
import { useContext } from "react";
import useMediaHandling from "@/hooks/useMediaHandling";
import ticketService from "@/services/ticket.service";
import { ITicket } from "@/types/Ticket";
import { useRouter } from "next/router";

const schema = yup.object().shape({
  name: yup.string().required("Please enter category name"),
  description: yup.string().required("Please enter category description"),
  price: yup.string().required("Please enter category price"),
  quantity: yup.string().required("Please enter category quantity"),
});
const useUpdateTicketModal = (id: string) => {
  const router = useRouter();
  const { setToaster } = useContext(ToasterContext);

  const {
    control,
    handleSubmit: handleSubmitForm,
    formState: { errors },
    reset,
    setValue: setValueUpdateTicket,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const updateTicket = async (payload: ITicket) => {
    const res = await ticketService.updateTicket(id, payload);
    return res;
  };

  const {
    mutate: mutateUpdateTicket,
    isPending: isPendingMutateUpdateTicket,
    isSuccess: isSuccessMutateUpdateTicket,
  } = useMutation({
    mutationFn: updateTicket,
    onError: (error) => {
      setToaster({
        type: "error",
        message: error.message,
      });
    },
    onSuccess: (data) => {
      setToaster({
        type: "success",
        message: "Ticket updated successfully",
      });
      reset();
    },
  });

  const handleUpdateTicket = (data: ITicket) => {
    data.events = `${router.query.id}`;
    data.price = Number(data.price);
    data.quantity = Number(data.quantity);
    mutateUpdateTicket(data);
  };

  return {
    control,
    errors,
    reset,
    handleSubmitForm,
    handleUpdateTicket,
    isPendingMutateUpdateTicket,
    isSuccessMutateUpdateTicket,
    setValueUpdateTicket,
  };
};
export default useUpdateTicketModal;
