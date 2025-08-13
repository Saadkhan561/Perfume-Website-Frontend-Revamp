import axiosInstance from "@/lib/axios";
import { URL } from "@/lib/base-urls/category-urls";
import { Category } from "@/types/interfaces/category-interface";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";

export const useGetParentCategories = (): UseQueryResult<
  Category[],
  AxiosError<{ error: string }>
> => {
  const getParentCategories = async (): Promise<Category[]> => {
    const response = await axiosInstance.get(URL.getParentCategories);
    return response.data;
  };
  return useQuery({
    queryKey: ["parentCategories"],
    queryFn: getParentCategories,
  });
};
