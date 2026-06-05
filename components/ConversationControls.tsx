"use client";

import {

doc,
updateDoc,
serverTimestamp

}

from "firebase/firestore";

import {

db

}

from "@/lib/firebase";

import {

CONVERSATION_STATUS

}

from "@/constants/conversationStatus";

interface Props{

conversationId:string

aiEnabled:boolean

mode:string

status:string

}

export default function ConversationControls({

conversationId,

aiEnabled,

mode,

status

}:Props){

const conversationRef=

doc(
db,
"conversations",
conversationId
)

const toggleAI=async()=>{

await updateDoc(

conversationRef,

{

aiEnabled:

!aiEnabled,

updatedAt:

serverTimestamp()

}

)

}

const toggleTakeover=async()=>{

await updateDoc(

conversationRef,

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

"ai",

updatedAt:

serverTimestamp()

}

)

}

const changeStatus=async(

value:string

)=>{

await updateDoc(

conversationRef,

{

status:value,

updatedAt:

serverTimestamp()

}

)

}

return(

<div className="

flex

gap-3

p-4

border-b

border-zinc-800

items-center

">

<button

onClick={toggleAI}

className="

px-4

py-2

rounded-lg

bg-zinc-800

"

>

{

aiEnabled

?

"Disable AI"

:

"Enable AI"

}

</button>

<button

onClick={toggleTakeover}

className="

px-4

py-2

rounded-lg

bg-zinc-800

"

>

{

mode==="ai"

?

"Take Over"

:

"Return To AI"

}

</button>

<select

value={status}

onChange={(e)=>

changeStatus(

e.target.value

)

}

className="

bg-zinc-900

rounded-lg

px-4

py-2

"

>

{

CONVERSATION_STATUS.map(

(item)=>(

<option

key={item.value}

value={item.value}

>

{item.label}

</option>

)

)

}

</select>

</div>

)

}