"use client";

import {

doc,

updateDoc

}

from "firebase/firestore";

import {

db

}

from "@/lib/firebase";

interface Props{

conversationId:string

status:string

}

export default function ConversationStatus({

conversationId,

status

}:Props){

const changeStatus=async(

value:string

)=>{

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

status:value

}

)

}

return(

<select

value={status}

onChange={(e)=>

changeStatus(

e.target.value

)

}

className="border px-2 py-2"

>

<option value="active">

active

</option>

<option value="pending">

pending

</option>

<option value="closed">

closed

</option>

</select>

)

}