import React from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
  Spinner,
} from "@material-tailwind/react";
import instance from '../axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

const Products = () => {
  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["food"],
    queryFn: async () => (await instance.get("/food")).data,
  });

  const mutation = useMutation({
    mutationFn: (id) => instance.delete(`/food/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["food"]);
      toast.success("FoodCard Deleted", {
        position: "top-center",
        theme: "dark",
      });
    },
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Вы уверены?',
      text: 'Это действие нельзя отменить',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e53e3e',
      cancelButtonColor: '#3182ce',
      confirmButtonText: 'Да, удалить!',
      cancelButtonText: 'Отмена',
    }).then((r) => r.isConfirmed && mutation.mutate(id));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 dark:bg-gray-900">
        <Spinner color="blue" />
      </div>
    );
  }

  if (error) {
    return (
      <Typography
        color="red"
        className="text-center py-10 bg-gray-50 dark:bg-gray-900"
      >
        Ошибка загрузки данных
      </Typography>
    );
  }

  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* добавили items-stretch, чтобы грид-элементы тянулись на одинаковую высоту */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {data.map((food) => (
          <Card
            key={food.id}
            className={`
              h-full flex flex-col          /* карточка растягивается и становится flex-контейнером */
              relative overflow-hidden rounded-xl
              shadow-lg transition-all duration-300 transform
              hover:-translate-y-1 hover:shadow-2xl
              bg-gradient-to-br from-yellow-50 via-white to-pink-50
              dark:bg-gray-800 dark:from-transparent dark:to-transparent
              text-gray-900 dark:text-gray-100
            `}
          >
            <CardHeader className="h-56 bg-gray-100 dark:bg-gray-700">
              <img
                src={food.img}
                alt={food.title}
                className="w-full h-full object-cover"
              />
            </CardHeader>
            
            {/* Body растягиваем на оставшееся пространство */}
            <CardBody className="flex-grow bg-white dark:bg-gray-800">
              <Typography
                variant="h5"
                className="mb-2 font-semibold text-gray-800 dark:text-gray-100"
              >
                {food.title}
              </Typography>
              <Typography className="text-sm text-gray-600 dark:text-gray-400 mb-1 font-[600] text-[21px]">
                {food.name}
              </Typography>
              <Typography className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {food.desc}
              </Typography>
              <Typography className="font-semibold text-indigo-600 dark:text-indigo-400">
                ${food.price}
              </Typography>
            </CardBody>
            
            {/* Footer прижимаем к низу карточки */}
            <CardFooter className="pt-0 flex justify-between gap-2 bg-white dark:bg-gray-800">
              <Link to={`/foodUpdate/${food.id}`}>
                <Button
                  size="sm"
                  variant="gradient"
                  color="green"
                  className="hover:scale-105 transition-transform duration-200"
                >
                  Update
                </Button>
              </Link>
              <Button
                size="sm"
                variant="gradient"
                color="red"
                onClick={() => handleDelete(food.id)}
                className="hover:scale-105 transition-transform duration-200"
              >
                Delete
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Products;
