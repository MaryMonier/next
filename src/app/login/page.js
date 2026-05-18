


import React from "react";
import { signIn } from "../auth";
export const metadata={
  title:"Login",
  description:"Login Page",
}
function login() {

  async function LOGIN(){
    "use server"
    await signIn("google",{redirectTo:"/users"})
  }

  return <>
  <form action={LOGIN}>
     <button style={{ color: 'white',fontWeight:'bold', backgroundColor : 'black', padding:'10px', margin:'5px', cursor:'pointer', borderRadius:'20px' }}>signIn With Google</button>
  </form>
 
  </>
}

export default login;
