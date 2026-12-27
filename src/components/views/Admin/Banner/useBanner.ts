import useChangeUrl from "@/hooks/useChangeUrl";
import bannerService from "@/services/banner.service";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useState } from "react";

const useBanner = () => {
  const [selectedId, setSelectedId] = useState<string>("");
  const router = useRouter();
  const { currentLimit, currentPage, currentSearch } = useChangeUrl();

  const getBanners = async () => {
    let params = `limit=${currentLimit}&page=${currentPage}`;
    if (currentSearch) {
      params += `&search=${currentSearch}`;
    }
    const res = await bannerService.getBanners(params);
    const { data } = res;
    return data;
  };

  const {
    data: dataBanners,
    isLoading: isLoadingBanners,
    isRefetching: isRefetchingBanners,
    refetch: refetchBanners,
  } = useQuery({
    queryKey: ["Banners", currentLimit, currentPage, currentSearch],
    queryFn: getBanners,
    enabled: router.isReady && !!currentLimit && !!currentPage,
  });

  return {
    dataBanners,
    isLoadingBanners,
    isRefetchingBanners,
    refetchBanners,

    selectedId,
    setSelectedId,
  };
};

export default useBanner;
