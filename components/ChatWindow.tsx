"use client";

import {

collection,
query,
orderBy,
onSnapshot,
addDoc,
serverTimestamp

}

from "firebase/firestore";
import {

doc,

updateDoc,



}

from "firebase/firestore";
import {

runAutoReply

}

from "@/lib/aiAutoReply"
import {

db

}

from "@/lib/firebase";

import {

useEffect,
useState

}

from "react";

import ConversationControls from "./ConversationControls";

export default function ChatWindow({

conversationId

}:{

conversationId:string

}){

const [

messages,

setMessages

]=useState<any[]>([])

const [

conversation,

setConversation

]=useState<any>(null)

const [

text,

setText

]=useState("")

useEffect(()=>{

if(!conversationId)return;

const unsub=

onSnapshot(

query(

collection(

db,

"conversations",

conversationId,

"messages"

),

orderBy(

"timestamp"

)

),

(snapshot)=>{

setMessages(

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

},[conversationId])

useEffect(()=>{

const unsub=

onSnapshot(

collection(

db,

"conversations"

),

(snapshot)=>{

const found=

snapshot.docs.find(

d=>d.id===conversationId

)

if(found){

setConversation({

id:found.id,

...found.data()

})

}

}

)

return ()=>unsub()

},[conversationId])

const send=async()=>{

if(!text)return;

await addDoc(

collection(

db,

"conversations",

conversationId,

"messages"

),

{

text,

sender:"admin",

timestamp:

serverTimestamp()

}

)

setText("")

}

const fakeCustomer = async () => {

const customerText =

"Customer needs help";

try{

/*

STEP A

Create customer message

*/

await addDoc(

collection(

db,

"conversations",

conversationId,

"messages"

),

{

text:

customerText,

sender:

"customer",

source:

"human",

timestamp:

serverTimestamp()

}

)

/*

STEP B

Update conversation metadata

*/

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

lastMessage:

customerText,

lastSender:

"customer",

status:

"active",

updatedAt:

serverTimestamp(),

unreadCount:

conversation?.unreadCount

?

conversation.unreadCount+1

:

1

}

)

/*

STEP C

(Optional)

Trigger AI reply

*/

const reply=

await runAutoReply(

customerText

)

if(reply){

await addDoc(

collection(

db,

"conversations",

conversationId,

"messages"

),

{

text:

reply,

sender:

"admin",

source:

"ai",

timestamp:

serverTimestamp()

}

)

}

}

catch(err){

console.log(err)

}

}

return(

<div className="flex flex-col flex-1 bg-zinc-950">

{

conversation && (

<ConversationControls

conversationId={conversationId}

aiEnabled={conversation?.aiEnabled ?? true}

mode={conversation?.mode ?? "ai"}

status={conversation?.status ?? "active"}

/>

)

}

<div className="flex-1 overflow-auto p-6 space-y-4">

{

messages.map(

(msg)=>(

<MessageBubble

key={msg.id}

message={msg}

/>

)

)

}

</div>

<div className="border-t border-zinc-800 p-5">

<div className="flex gap-3">

<input

value={text}

onChange={(e)=>

setText(

e.target.value

)

}

placeholder="Type message..."

className="

flex-1

bg-zinc-900

rounded-xl

px-4

py-3

outline-none

"

/>

<button

onClick={send}

className="

bg-indigo-600

px-5

rounded-xl

"

>

Send

</button>

<button

onClick={fakeCustomer}

className="

bg-zinc-800

px-5

rounded-xl

"

>

Fake Customer

</button>

</div>

</div>

</div>

)

}

function MessageBubble({

message

}:any){

const isAdmin=

message.sender==="admin"

return(

<div

className={`

flex

${

isAdmin

?

"justify-end"

:

"justify-start"

}

`}

>

<div

className={`

max-w-[70%]

rounded-2xl

px-4

py-3

${

isAdmin

?

"bg-indigo-600"

:

"bg-zinc-800"

}

`}

>

{/* <div className="text-xs opacity-70 mb-1">

{message.sender}

</div> */}
<div className="text-xs opacity-70 flex gap-2">

<span>

{message.sender}

</span>

{

message.source==="ai"

&&

(

<span className="text-indigo-400">

AI

</span>

)

}

</div>
<div>

{message.text}

</div>

</div>

</div>

)

}