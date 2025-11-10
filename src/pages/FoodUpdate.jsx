import React from "react";
import {
  Card,
  Input,
  Button,
  Typography,
  Spinner,
} from "@material-tailwind/react";
import instance from "../axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const FoodUpdate = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { id } = useParams();

  // — запрос на обновление оставляем без изменений —
  async function handleUpdate(data_) {
    await instance.put(`/food/${id}`, data_);
  }
  const mutation = useMutation({
    mutationFn: handleUpdate,
    onSuccess: () => {
      queryClient.invalidateQueries(["food"]);
      toast.success("FoodCard Updated", {
        position: "top-center",
        theme: "dark",
      });
      navigate("/");
    },
  });

  // — запрос на получение оставляем без изменений —
  async function handleGet() {
    const response = await instance.get(`/food/${id}`);
    return response.data;
  }
  const { isLoading, isError, data } = useQuery({
    queryKey: ["foodId", id],
    queryFn: handleGet,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (values) => {
    mutation.mutate(values);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Spinner className="w-12 h-12" color="blue" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
        <Typography color="red" className="text-center">
          Не удалось загрузить данные
        </Typography>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <Card className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
        <div className="px-8 py-6">
          <Typography
            variant="h4"
            className="font-bold mb-2 text-gray-800 dark:text-gray-100"
          >
            Update Food Card
          </Typography>
          <Typography className="text-gray-500 dark:text-gray-400 mb-6">
            Внесите изменения и нажмите «Update».
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Image URL */}
            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Image URL
              </Typography>
              <Input
                {...register("img", { required: true })}
                defaultValue={data?.img}
                size="lg"
                placeholder="https://..."
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
              {errors.img && (
                <Typography variant="small" color="red" className="mt-1">
                  Это поле обязательно
                </Typography>
              )}
            </div>

            {/* Title */}
            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Title
              </Typography>
              <Input
                {...register("title", { required: true })}
                defaultValue={data?.title}
                size="lg"
                placeholder="Enter title"
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
              {errors.title && (
                <Typography variant="small" color="red" className="mt-1">
                  Это поле обязательно
                </Typography>
              )}
            </div>

            {/* Name */}
            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Name
              </Typography>
              <Input
                {...register("name", { required: true })}
                defaultValue={data?.name}
                size="lg"
                placeholder="Enter name"
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
              {errors.name && (
                <Typography variant="small" color="red" className="mt-1">
                  Это поле обязательно
                </Typography>
              )}
            </div>

            {/* Description */}
            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Description
              </Typography>
              <Input
                {...register("desc", { required: true })}
                defaultValue={data?.desc}
                size="lg"
                placeholder="Enter description"
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
              {errors.desc && (
                <Typography variant="small" color="red" className="mt-1">
                  Это поле обязательно
                </Typography>
              )}
            </div>

            {/* Price */}
            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Price
              </Typography>
              <Input
                {...register("price", { required: true })}
                defaultValue={data?.price}
                size="lg"
                placeholder="Enter price"
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
              {errors.price && (
                <Typography variant="small" color="red" className="mt-1">
                  Это поле обязательно
                </Typography>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              fullWidth
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 
                         text-white font-semibold rounded-lg 
                         transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Update
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default FoodUpdate;
