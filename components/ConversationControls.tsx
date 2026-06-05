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

export default function ConversationControls({

conversationId,
aiEnabled,
mode,
status

}:any){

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

const takeover=async()=>{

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

"ai"

}

)

}

return(

<div className="border-b border-zinc-800 p-4 flex gap-3">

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

onClick={takeover}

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

onChange={async(e)=>{

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

status:e.target.value

}

)

}}

className="

bg-zinc-900

rounded-lg

px-3

"

>

<option>

active

</option>

<option>

pending

</option>

<option>

closed

</option>

</select>

</div>

)

}