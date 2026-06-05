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

import AssignConversation
from "./AssignConversation";

import ConversationStatus
from "./ConversationStatus";

interface Props{

conversationId:string

aiEnabled:boolean

mode:string

assignedTo?:string

status:string

}

export default function ConversationControls({

conversationId,

aiEnabled,

mode,

assignedTo,

status

}:Props){

const toggleAI=async()=>{

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

aiEnabled:

!aiEnabled

}

)

}

const toggleTakeover=async()=>{

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

mode:

mode==="ai"

?

"human"

:

"ai",

handledBy:

mode==="ai"

?

"human"

:

"ai"

}

)

}

return(

<div className="flex gap-2 p-4 border-b flex-wrap items-center">

{/* AI Toggle */}

<button

onClick={toggleAI}

className="border px-3 py-2"

>

{

aiEnabled

?

"Disable AI"

:

"Enable AI"

}

</button>

{/* Takeover */}

<button

onClick={toggleTakeover}

className="border px-3 py-2"

>

{

mode==="ai"

?

"Take Over"

:

"Return To AI"

}

</button>

{/* Assignment */}

<AssignConversation

conversationId={conversationId}

assignedTo={assignedTo}

/>

{/* Status */}

<ConversationStatus

conversationId={conversationId}

status={status}

/>

</div>

)

}