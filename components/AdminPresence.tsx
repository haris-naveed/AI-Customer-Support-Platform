"use client";

import {

doc,

setDoc,

serverTimestamp

}

from "firebase/firestore";

import {

useEffect

}

from "react";

import {

auth,

db

}

from "@/lib/firebase";

export default function AdminPresence(){

useEffect(()=>{

const user=

auth.currentUser;

if(!user)return;

const updatePresence=async()=>{

await setDoc(

doc(

db,

"admins",

user.uid

),

{

email:user.email,

online:true,

lastSeen:

serverTimestamp()

},

{

merge:true

}

)

}

updatePresence();

const interval=

setInterval(

updatePresence,

30000

)

return()=>{

clearInterval(interval)

}

},[])

return null

}