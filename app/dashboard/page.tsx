"use client";

import { useState } from "react";

import AuthGuard from "@/components/AuthGuard";

import DashboardStats from "@/components/DashboardStats";

import ConversationList from "@/components/ConversationList";

import ChatWindow from "@/components/ChatWindow";

import AISuggestions from "@/components/AISuggestions";

export default function Dashboard(){

const [selected,setSelected]=useState("");

return(

<AuthGuard>

<div className="h-screen bg-zinc-950 text-white flex flex-col">

{/* Header */}

<header className="h-16 border-b border-zinc-800 px-6 flex items-center justify-between">

<div>

<h1 className="font-bold text-xl">

Support Dashboard

</h1>

<p className="text-zinc-400 text-sm">

AI Customer Support Platform

</p>

</div>

<div className="flex gap-3">

<input

placeholder="Search"

className="bg-zinc-900 rounded-lg px-4 py-2 outline-none"

/>

<div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">

A

</div>

</div>

</header>

{/* Stats */}

<DashboardStats/>

{/* Main */}

<div className="flex flex-1 overflow-hidden">

<ConversationList

selected={selected}

setSelected={setSelected}

/>

<div className="flex flex-1 overflow-hidden">

{

selected ? (

<>

<ChatWindow

conversationId={selected}

/>

<AISuggestions

conversationId={selected}

/>

</>

):(

<div className="flex flex-1 items-center justify-center text-zinc-500">

Select Conversation

</div>

)

}

</div>

</div>

</div>

</AuthGuard>

)

}