import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { data } from "react-router";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader, TextInput } from "flowbite-react";

export default function UpdateComment({ postId , name="authentication" }) {
  
  const { register, handleSubmit } = useForm({
    defaultValues: {
      content: "",
    },
  });

  const [open, setOpen] = useState(false)

  async function handleUpdateComment(value) {
    let { data } = await axios.put(`https://linked-posts.routemisr.com/comments/${postId}`, value, {
      headers: {
        token: localStorage.getItem('token')
      }
    })


    console.log(value);
    console.log(data);

    if (data.message == "success") {
      toast.success('Comment Updated')

      setTimeout(() => {
        window.location.reload()
      }, 1000)
    }

  }






  return (
    <>

      
      <Button className="rounded-2xl xs: p-3" onClick={() => setOpen(true)}>Update Comment</Button>
      <Modal show={open} onClose={() => setOpen(false)}>
        <ModalHeader>Update Comment</ModalHeader>
        
          <form onSubmit={handleSubmit(handleUpdateComment)}>
          <ModalBody className="space-y-6">
          
           
            <TextInput {...register('content')} id="email"  placeholder="Comment..." type="text" />
          
        </ModalBody>
        <ModalFooter>
          <Button type="submit" className="cursor-pointer" >Update</Button>
          <Button className="cursor-pointer" color="alternative" onClick={() => setOpen(false)}>
            Decline
          </Button>
        </ModalFooter>
          </form>
   
      </Modal> 
      
      

      
      
    </>
  );
}