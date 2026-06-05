"use client";

import {

collection,

query,

orderBy,

onSnapshot,

addDoc,

serverTimestamp,

updateDoc,

doc,

getDoc

}

from "firebase/firestore";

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
import {

processAIReply

}

from "@/lib/ai/processAIReply";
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

const load=async()=>{

const snap=

await getDoc(

doc(

db,

"conversations",

conversationId

)

)

setConversation(

snap.data()

)

}

load()

updateDoc(

doc(

db,

"conversations",

conversationId

),

{

unreadCount:0

}

)

},[conversationId])

useEffect(()=>{

if(!conversationId)return;

const q=query(

collection(

db,

"conversations",

conversationId,

"messages"

),

orderBy(

"timestamp"

)

)

const unsub=

onSnapshot(

q,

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

const send=async()=>{

if(!text)return;

const message=text;

setText("");

/*

SAVE ADMIN MESSAGE

*/

await addDoc(

collection(

db,

"conversations",

conversationId,

"messages"

),

{

text:message,

sender:"admin",

source:"human",

timestamp:

serverTimestamp()

}

)

/*

UPDATE CONVERSATION

*/

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

lastMessage:

message,

lastSender:

"admin",

updatedAt:

serverTimestamp()

}

)

}
const fakeCustomerMessage=async()=>{

const message=

"Customer needs help"

await addDoc(

collection(

db,

"conversations",

conversationId,

"messages"

),

{

text:message,

sender:"customer",

source:"human",

timestamp:

serverTimestamp()

}

)

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

lastMessage:

message,

lastSender:

"customer",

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

await processAIReply(

conversationId,

message

)

}
return(

<div className="flex flex-col flex-1">

{

conversation && (

<ConversationControls

conversationId={conversationId}

aiEnabled={conversation.aiEnabled}

mode={conversation.mode}

assignedTo={conversation.assignedTo}

status={conversation.status}

/>

)

}

<div className="flex-1 overflow-auto p-4">

{

messages.map(

(msg)=>(

<div key={msg.id}>

<strong>

{msg.sender}

</strong>

:

{msg.text}

</div>

)

)

}

</div>

{/* <div className="border-t p-4">

<input

value={text}

onChange={(e)=>

setText(

e.target.value

)

}

className="border p-2 w-full"

/>

<button

onClick={send}

>

Send

</button>

</div> */}
<div className="border-t p-4">

<input

value={text}

onChange={(e)=>

setText(

e.target.value

)

}

className="border p-2 w-full"

/>

<div className="flex gap-2 mt-2">

<button

onClick={send}

>

Send

</button>

<button

onClick={fakeCustomerMessage}

>

Fake Customer

</button>

</div>

</div>
</div>

)

}