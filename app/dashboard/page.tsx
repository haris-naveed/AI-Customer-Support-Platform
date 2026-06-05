"use client";

import {

useState

}

from "react";

import AuthGuard
from "@/components/AuthGuard";

import DashboardStats
from "@/components/DashboardStats";

import ConversationList
from "@/components/ConversationList";

import ChatWindow
from "@/components/ChatWindow";

import AISuggestions
from "@/components/AISuggestions";
import AdminPresence from "@/components/AdminPresence";

export default function Dashboard(){

const [

selected,

setSelected

]=useState("")

return(

<AuthGuard>
<AdminPresence/>
<div className="h-screen flex flex-col">

<DashboardStats/>

<div className="flex flex-1">

<ConversationList

selected={selected}

setSelected={setSelected}

/>

{

selected && (

<>

<ChatWindow

conversationId={selected}

/>

<AISuggestions

conversationId={selected}

/>

</>

)

}

</div>

</div>

</AuthGuard>

)

}