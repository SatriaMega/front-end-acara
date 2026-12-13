import DataTable from "@/components/ui/DataTable";
import { Key, ReactNode, useCallback, useEffect } from "react";
import Image from "next/image";
import { Button, Chip, useDisclosure } from "@nextui-org/react";
import { useRouter } from "next/router";
import { COLUMN_LIST_EVENT } from "./Event.constants";
import { LIMIT_LISTS } from "@/constants/list.constants";
import useEvent from "./useEvent";
import InputFile from "@/components/ui/InputFile/InputFile";
import useChangeUrl from "@/hooks/useChangeUrl";
import DropdownAction from "@/components/commons/DropdownAction";
import AddEventModal from "./AddEventModal";
import DeleteEventModal from "./DeleteEventModal";

const Event = () => {
  const { push, isReady, query } = useRouter();
  const {
    dataEvents,
    isLoadingEvents,
    isRefetchingEvents,
    refetchEvents,
    selectedId,
    setSelectedId,
  } = useEvent();

  const addEventModal = useDisclosure();
  const deleteEventModal = useDisclosure();
  const { setUrl } = useChangeUrl();

  useEffect(() => {
    if (isReady) {
      setUrl();
    }
  }, [isReady]);

  const renderCell = useCallback(
    (event: Record<string, unknown>, columnKey: Key) => {
      const cellValue = event[columnKey as keyof typeof event];

      switch (columnKey) {
        case "banner": {
          const bannerSrc = String(cellValue ?? "");
          const isValidUrl =
            bannerSrc.startsWith("/") ||
            bannerSrc.startsWith("http://") ||
            bannerSrc.startsWith("https://");

          return isValidUrl ? (
            <Image
              src={bannerSrc}
              alt="banner"
              width={200}
              height={100}
              className="aspect-video w-36 rounded-lg object-cover"
            />
          ) : (
            <span className="text-xs text-default-400">
              {bannerSrc || "No banner"}
            </span>
          );
        }
        case "isPublished":
          return (
            <Chip color={cellValue === true ? "success" : "warning"}>
              {cellValue === true ? "Published" : "Unpublished"}
            </Chip>
          );
        case "actions":
          return (
            <DropdownAction
              onPressButtonDetail={() => push(`/admin/event/${event._id}`)}
              onPressButtonDelete={() => {
                setSelectedId(event.id as string);
                deleteEventModal.onOpen();
              }}
            />
          );
        default:
          return cellValue as ReactNode;
      }
    },
    [push],
  );
  return (
    <section>
      {Object.keys(query).length > 0 && (
        <DataTable
          buttonTopContentLabel="Create Event"
          columns={COLUMN_LIST_EVENT}
          data={dataEvents?.data || []}
          emptyContent="Event is empty"
          isLoading={isLoadingEvents || isRefetchingEvents}
          onClickButtonTopContent={addEventModal.onOpen}
          totalPages={dataEvents?.pagination.totalPages}
          renderCell={renderCell}
        ></DataTable>
      )}
      <AddEventModal {...addEventModal} refetchEvents={refetchEvents} />
      <DeleteEventModal
        {...deleteEventModal}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
        refetchEvents={refetchEvents}
      />
    </section>
  );
};

export default Event;
