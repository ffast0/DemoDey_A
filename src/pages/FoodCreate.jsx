import React from "react";
import {
  Card,
  Input,
  Button,
  Typography,
} from "@material-tailwind/react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";

const FoodCreate = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const createFood = async (food) => {
    await instance.post("/food", food);
  };

  const mutation = useMutation({
    mutationFn: createFood,
    onSuccess: () => {
      toast.success("FoodCard Created", {
        position: "top-center",
        theme: "dark",
      });
      navigate("/");
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <Card className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
        <div className="px-8 py-6">
          <Typography variant="h4" className="font-bold mb-2 text-gray-800 dark:text-gray-100">
            Create Food Card
          </Typography>
          <Typography className="text-gray-500 dark:text-gray-400 mb-6">
            Fill in the details below to add a new food item.
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <Typography variant="h6" className="mb-1 text-gray-700 dark:text-gray-200">
                Image URL
              </Typography>
              <Input
                {...register("img", { required: true })}
                size="lg"
                placeholder="https://..."
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:border-indigo-500 focus:ring-indigo-500 transition"
              />
              {errors.img && (
                <Typography variant="small" color="red" className="mt-1">
                  This field is required
                </Typography>
              )}
            </div>

            <div>
              <Typography variant="h6" className="mb-1 text-gray-700 dark:text-gray-200">
                Title
              </Typography>
              <Input
                {...register("title", { required: true })}
                size="lg"
                placeholder="Enter title"
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:border-indigo-500 focus:ring-indigo-500 transition"
              />
              {errors.title && (
                <Typography variant="small" color="red" className="mt-1">
                  This field is required
                </Typography>
              )}
            </div>

            <div>
              <Typography variant="h6" className="mb-1 text-gray-700 dark:text-gray-200">
                Name
              </Typography>
              <Input
                {...register("name", { required: true })}
                size="lg"
                placeholder="Enter name"
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:border-indigo-500 focus:ring-indigo-500 transition"
              />
              {errors.name && (
                <Typography variant="small" color="red" className="mt-1">
                  This field is required
                </Typography>
              )}
            </div>

            <div>
              <Typography variant="h6" className="mb-1 text-gray-700 dark:text-gray-200">
                Description
              </Typography>
              <Input
                {...register("desc", { required: true })}
                size="lg"
                placeholder="Enter description"
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:border-indigo-500 focus:ring-indigo-500 transition"
              />
              {errors.desc && (
                <Typography variant="small" color="red" className="mt-1">
                  This field is required
                </Typography>
              )}
            </div>

            <div>
              <Typography variant="h6" className="mb-1 text-gray-700 dark:text-gray-200">
                Price
              </Typography>
              <Input
                {...register("price", { required: true })}
                size="lg"
                placeholder="Enter price"
                className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                           border border-gray-300 dark:border-gray-600 rounded-lg 
                           focus:border-indigo-500 focus:ring-indigo-500 transition"
              />
              {errors.price && (
                <Typography variant="small" color="red" className="mt-1">
                  This field is required
                </Typography>
              )}
            </div>

            <Button
              type="submit"
              fullWidth
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 
                         text-white font-semibold rounded-lg 
                         transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Create
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default FoodCreate;
