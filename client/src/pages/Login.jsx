import React, { useEffect, useState } from 'react';
// G65KKfbIFD7o11QY
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import { useLoginUserMutation, useRegisterUserMutation } from '@/features/api/authApi';
import { Loader2 } from "lucide-react";
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';



const Login =() =>{
  const[signupInput, setSignupInput] = useState({ name:"", email:"", password:""});
    
  const[loginInput, setLoginInput] = useState({email:"", password:""});

   const [registerUser,{data:registerData,error:registerError,isLoading:registerIsLoading,isSuccess:registerIsSuccess}] = useRegisterUserMutation()
  const [loginUser,{data:loginData, error:loginError,isLoading:loginIsLoading,isSuccess:loginIsSuccess}] = useLoginUserMutation();

 

  const navigate = useNavigate();
   

   const changeInputHandler =(e,type) => {
    const{name,value} =e.target;
       if(type=== "signup") {
        setSignupInput({...signupInput, [name]: value});
       } else{
        setLoginInput({...loginInput, [name]: value});
       }
  };

  

   const handleRegistration = async (type) => {
      const inputData = type === "signup" ? signupInput : loginInput;
    
      const action = type === "signup" ? registerUser: loginUser;
      await action(inputData);
      
      
     };

    
  
     useEffect( () =>{
      console.log("loginIsSuccess:", loginIsSuccess);
  console.log("loginData:", loginData);
  console.log("loginError:", loginError);

         if(registerIsSuccess && registerData){
          toast.success(registerData.message || "Signup Successful.")
         }
         if(registerError){
          toast.error(registerError.data.message || "Signup Failed.")
         }
         if(loginIsSuccess && loginData){
          toast.success(loginData?.message || "Login Successful.")
         
           navigate("/");
        
         }
         if(loginError){
          toast.error( loginError.data.message || "Login Failed.")
         }
       },[loginIsLoading, registerIsLoading,loginData,registerData,loginError,registerError]);

  return (
     <div className=" flex items-center w-full justify-center  mt-5">
     <Tabs defaultValue="login" className="w-[400px]">
          <TabsList className="grid w-full grid-cols-2 ">
            <TabsTrigger value="signup">Signup</TabsTrigger>
            <TabsTrigger value="login">Login</TabsTrigger>
          </TabsList>
  
          {/* Signup Tab */}
          <TabsContent value="signup">
            <Card>
              <CardHeader>
                <CardTitle>Signup</CardTitle>
                <CardDescription>
                  Create a new account and click signup when you're done.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div  className="space-y-5">
                  <label htmlFor="name" className=" block text-sm text-left">Name</label>
                  <Input type="text"  name="name" value={signupInput.name}  onChange = {(e) => changeInputHandler(e,"signup" )} placeholder="Eg. Divya Raj" required ={true} />
                </div>
                <div  className="space-y-5">
                  <label htmlFor="email" className=" block text-sm text-left">Email</label>
                  <Input type="email"   name="email" value={signupInput.email} onChange = {(e) => changeInputHandler(e,"signup" )} placeholder="Eg. divyaraj123@gmail.com"  required ={true}/>
                </div>
                <div  className="space-y-5">
                  <label htmlFor="password" className=" block text-sm text-left">Password</label>
                  <Input type="password"  name="password" value={signupInput.password}  onChange = {(e) => changeInputHandler(e,"signup" )}  placeholder="Eg. xyz" required={true} />
                </div>
              </CardContent>
              <CardFooter>

                <Button  disabled={registerIsLoading} onClick ={() =>   handleRegistration("signup")}> 
                  {
                    registerIsLoading ? (
                      <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin"/> Please wait
                      </>
                    ):"Signup"
                  }

               </Button>
              </CardFooter>
            </Card>
          </TabsContent>
  
          {/* Login Tab */}
          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                Login your password here. After signup, you'll be logged in.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div  className="space-y-1">
                  <label htmlFor="email-login" className=" block text-sm text-left">Email</label>
                  <Input type="email"  name="email" value={loginInput.email} onChange = {(e) => changeInputHandler(e,"login" )}  placeholder="Eg. divyaraj123@gmail.com" required ={true}/>
                </div>
                <div  className="space-y-1">
                  <label htmlFor="password-login" className=" block text-sm text-left">Password</label>
                  <Input type="password" name="password" value={loginInput.password}   onChange = {(e) => changeInputHandler(e,"login" )} placeholder="Eg. xyz" required ={true} />
                </div>
              </CardContent>
              <CardFooter>
               
                <Button disabled={loginIsLoading}  onClick ={() =>   handleRegistration("login")}>
                 {
                  loginIsLoading ? (
                    <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/> Please wait
                    </>
                  ) :"Login"
                 }
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
        </div>
  )
}
export default Login;