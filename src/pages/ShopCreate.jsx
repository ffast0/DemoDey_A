import React from "react";
import {
  Card,
  Input,
  Button,
  Typography,
  Spinner,
} from "@material-tailwind/react";
import instance from "../axios";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ShopCreate = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  async function handleCreate(item) {
    await instance.post("/Schema", item);
  }

  const mutation = useMutation({
    mutationFn: handleCreate,
    onSuccess: () => {
      navigate("/shop");
      toast.success("ShopCard Created", {
        position: "top-center",
        theme: "dark",
      });
    },
    onError: (err) => {
      toast.error(err.message || "Creation failed", {
        position: "top-center",
        theme: "dark",
      });
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <Card className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
        <div className="px-8 py-6">
          <Typography
            variant="h4"
            className="font-bold mb-2 text-gray-800 dark:text-gray-100"
          >
            Create Shop Item
          </Typography>
          <Typography className="text-gray-500 dark:text-gray-400 mb-6">
            Enter details below to add a new shop item.
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Image URL
              </Typography>
              <Input
                {...register("img", { required: true })}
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

            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Title
              </Typography>
              <Input
                {...register("title", { required: true })}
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

            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Description
              </Typography>
              <Input
                {...register("desc", { required: true })}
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

            <div>
              <Typography
                variant="h6"
                className="mb-1 text-gray-700 dark:text-gray-200"
              >
                Price
              </Typography>
              <Input
                {...register("price", { required: true })}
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

            <Button
              type="submit"
              fullWidth
              disabled={mutation.isLoading}
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg
                         flex items-center justify-center space-x-2 transform hover:-translate-y-0.5
                         transition-all duration-200 disabled:opacity-50"
            >
              {mutation.isLoading && <Spinner color="white" className="w-5 h-5" />}
              <span>Create</span>
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default ShopCreate;
