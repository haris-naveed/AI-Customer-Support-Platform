"use client";

import {

collection,

query,

orderBy,

onSnapshot

}

from "firebase/firestore";

import {

db

}

from "@/lib/firebase";

import {

useEffect,

useMemo,

useState

}

from "react";

export default function ConversationList({

selected,

setSelected

}:any){

const [

search,

setSearch

]=useState("");

const [

filter,

setFilter

]=useState("all");

const [

conversations,

setConversations

]=useState<any[]>([]);

useEffect(()=>{

const q=query(

collection(

db,

"conversations"

),

orderBy(

"updatedAt",

"desc"

)

)

const unsub=

onSnapshot(

q,

(snapshot)=>{

setConversations(

snapshot.docs.map(

doc=>({

id:doc.id,

...doc.data()

})

)

)

}

)

return ()=>unsub()

},[])

const filtered=

useMemo(()=>{

return conversations.filter(

(conv)=>{

const searchMatch=

conv.customerName

.toLowerCase()

.includes(

search.toLowerCase()

)

const filterMatch=

filter==="all"

||

conv.status===filter

return searchMatch && filterMatch

}

)

},[

search,

filter,

conversations

])

return(

<div className="w-80 border-r flex flex-col">

<div className="p-3 border-b">

<input

className="border p-2 w-full"

placeholder="Search"

value={search}

onChange={(e)=>

setSearch(

e.target.value

)

}

/>

<select

className="border w-full mt-2"

value={filter}

onChange={(e)=>

setFilter(

e.target.value

)

}

>

<option value="all">

All

</option>

<option value="active">

Active

</option>

<option value="pending">

Pending

</option>

<option value="closed">

Closed

</option>

</select>

</div>

<div className="flex-1 overflow-auto">

{

filtered.map(

(conv)=>(

<div

key={conv.id}

className="p-4 border-b cursor-pointer"

onClick={()=>setSelected(conv.id)}

>

<div className="flex justify-between">

<div>

{conv.customerName}

</div>

{

conv.unreadCount>0 && (

<div className="border px-2 rounded">

{conv.unreadCount}

</div>

)

}

</div>

<div>

{conv.lastMessage}

</div>

<div>

{conv.status}

</div>

</div>

)

)

}

</div>

</div>

)

}