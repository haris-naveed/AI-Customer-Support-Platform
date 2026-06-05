"use client";

import {

doc,

updateDoc

}

from "firebase/firestore";

import {

auth,

db

}

from "@/lib/firebase";

interface Props{

conversationId:string

assignedTo?:string

}

export default function AssignConversation({

conversationId,

assignedTo

}:Props){

const assign=async()=>{

const user=

auth.currentUser;

if(!user)return;

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

assignedTo:

user.uid

}

)

}

return(

<button

className="border px-3 py-2"

onClick={assign}

>

{

assignedTo

?

"Assigned"

:

"Assign To Me"

}

</button>

)

}