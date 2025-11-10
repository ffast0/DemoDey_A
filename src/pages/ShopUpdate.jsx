import React from 'react'
import {
  Card,
  Input,
  Checkbox,
  Button,
  Typography,
} from "@material-tailwind/react";
import instance from '../axios';
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';





const ShopUpdate = () => {
    const queryClient = useQueryClient()

    let { id } = useParams()
    
    async function handleUpdate(data_) {
        await instance.put(`/Schema/${id}`, data_)
    }
    
    let nav = useNavigate()

    const mutation = useMutation({
    mutationFn: handleUpdate,
    onSuccess: () => {
        queryClient.invalidateQueries(["item"])
        toast.success("FoodCard Updated", {
            position: "top-center",
            theme: "dark",
             
        })
        nav("/shop")
       
    }
  })

  async function handleGet() {
    const response = await instance.get(`/Schema/${id}`)
    
    return response.data
  }

  const {isLoading, error, data} = useQuery({
    queryKey: ["itemid"],
    queryFn: handleGet
  }) 

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data_) => {
     mutation.mutate(data_)
  }


  return (
    <div className='mx-[200px] my-[10px] shadow-2xl shadow-black rounded-[24px]'>
        <Card color="transparent" shadow={false} className='px-[20px] py-[20px]'>
      <Typography variant="h4" color="blue-gray">
        Update
      </Typography>
      <Typography color="gray" className="mt-1 font-normal">
        Nice to meet you! Enter your details to Uptade.
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
        <div className="mb-1 flex flex-col gap-6">
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            Enter Img
          </Typography>
          <Input
            defaultValue={data?.img} {...register("img")}
            size="lg"
            placeholder="Img"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            Enter Title
          </Typography>
          <Input
            defaultValue={data?.title} {...register("title")}
            size="lg"
            placeholder="Title"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            Enter Desc
          </Typography>
          <Input
            defaultValue={data?.desc} {...register("desc")}
            size="lg"
            placeholder="Desc"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
          <Typography variant="h6" color="blue-gray" className="-mb-3">
            Enter Price
          </Typography>
          <Input
            defaultValue={data?.price} {...register("price")}
            size="lg"
            placeholder="Price"
            className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
        </div>
        <Button className="mt-6" type='submit' fullWidth>
          Update
        </Button>
      </form>
    </Card>
    </div>
  )
}

export default ShopUpdate