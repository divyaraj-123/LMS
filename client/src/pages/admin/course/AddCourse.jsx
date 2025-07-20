import React from 'react'
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useCreateCourseMutation } from "@/features/api/courseApi";
import { toast } from "sonner";


const AddCourse = () => {
     const [courseTitle, setCourseTitle] = useState("");
      const [category, setCategory] = useState("");


      const [createCourse, { data, isLoading, error, isSuccess }] =
    useCreateCourseMutation();

       const navigate = useNavigate();
      

       

  const getSelectedCategory = (value) => {
    setCategory(value);
  };

   const createCourseHandler = async () => {
    await createCourse({ courseTitle, category });
  };

   // for displaying toast
  useEffect(()=>{
    if(isSuccess){
        toast.success(data?.message || "Course created.");
        navigate("/admin/course");
    }
  },[isSuccess, error])
  
  return (
    <div className="flex-1 mx-10">
      <div className="mb-4">
        <h1 className="font-bold text-xl">
          Lets add course, add some basic course details for your new course
        </h1>
        <p className="text-sm">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus,
          laborum!
        </p>
      </div>
       <div className="space-y-4">
        <div>
          <Label>Title</Label>
          <Input
            type="text"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            placeholder="Your Course Name"
          />
        </div>
      </div>
       <div>
          <Label>Category</Label>
         <Select  onValueChange={getSelectedCategory}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select a Category" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Category</SelectLabel>
          <SelectItem value="Next Js">Next Js</SelectItem>
          <SelectItem value="Mern Stack">Mern Stack</SelectItem>
          <SelectItem value="MongoDb">MongoDb</SelectItem>
          <SelectItem value="Java">Java</SelectItem>
          <SelectItem value="Frontend Developement">Frontend Developement</SelectItem>
           <SelectItem value="Backend Developement">Backend Developement</SelectItem>
          
            <SelectItem value="Docker">HTML5</SelectItem>
             
        </SelectGroup>
      </SelectContent>
    </Select>
        </div>
         <div className="flex items-center gap-2">
          <Button variant="outline"  onClick={() => navigate("/admin/course")} >
            Back
          </Button>
          <Button  disabled={isLoading}  onClick={createCourseHandler}>
            
              {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </>
            ) : (
              "Create"
            )}
            
          </Button>
        </div>
      </div>
       
  );
}

export default AddCourse
