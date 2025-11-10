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

const Shop = () => {
  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["item"],
    queryFn: async () => {
      const { data } = await instance.get("/Schema");
      return data;
    },
  });

  const mutation = useMutation({
    mutationFn: (id) => instance.delete(`/Schema/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["item"]);
      toast.success("ShopCard Deleted", {
        position: "top-center",
        theme: "dark",
      });
    },
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Удалить этот товар?',
      text: 'Это действие необратимо',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e53e3e',
      cancelButtonColor: '#3182ce',
      confirmButtonText: 'Да, удалить',
      cancelButtonText: 'Отмена',
    }).then((result) => {
      if (result.isConfirmed) {
        mutation.mutate(id);
      }
    });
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
        Ошибка загрузки товаров
      </Typography>
    );
  }

  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {data.map((item) => (
          <Card
            key={item.id}
            className="
              h-full flex flex-col justify-between
              relative overflow-hidden rounded-xl
              shadow-lg dark:shadow-black/40
              transition-all duration-300 transform
              hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-900/30
              bg-gradient-to-br from-green-50 via-white to-blue-50
              dark:bg-gray-800
              cursor-pointer
            "
          >
            <CardHeader className="h-56 bg-gray-100 dark:bg-gray-700">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </CardHeader>

            <CardBody className="flex-grow bg-white dark:bg-gray-800">
              <Typography
                variant="h5"
                className="mb-2 font-semibold text-gray-900 dark:text-gray-100"
              >
                {item.title}
              </Typography>
              <Typography className="text-sm text-gray-700 dark:text-gray-400 mb-1">
                {item.desc || '\u00A0'}
              </Typography>
              <Typography className="font-medium text-indigo-600 dark:text-indigo-300">
                ${item.price}
              </Typography>
            </CardBody>

            <CardFooter className="pt-0 flex justify-between gap-2 bg-white dark:bg-gray-800">
              <Link to={`/shopUpdate/${item.id}`}>
                <Button
                  size="sm"
                  variant="gradient"
                  color="green"
                  className="transition-transform duration-200 hover:scale-105"
                >
                  Update
                </Button>
              </Link>
              <Button
                size="sm"
                variant="gradient"
                color="red"
                onClick={() => handleDelete(item.id)}
                className="transition-transform duration-200 hover:scale-105"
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

export default Shop;
