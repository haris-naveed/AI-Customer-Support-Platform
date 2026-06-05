"use client";

import {

doc,

updateDoc

}

from "firebase/firestore";

import {

db,

auth

}

from "@/lib/firebase";

export default function AssignConversation({

conversationId,

assignedTo

}:any){

const assign=async()=>{

if(!conversationId)return;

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

onClick={assign}

className="px-4 py-2 rounded-lg bg-zinc-800"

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