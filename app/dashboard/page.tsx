"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {

const [title, setTitle] = useState("");
const [price, setPrice] = useState("");
const [location, setLocation] = useState("");
const [description, setDescription] = useState("");

async function addLand() {

const { error } = await supabase
.from("lands")
.insert({
title,
price,
location,
description
});

if (error) {

alert("Error adding land");

} else {

alert("Land Added Successfully");

}

}

return (

<div className="p-10">

<h1 className="text-3xl mb-4">

Add Land

</h1>

<input
className="border p-2 block mb-2"
placeholder="Title"
onChange={(e)=>setTitle(e.target.value)}
/>

<input
className="border p-2 block mb-2"
placeholder="Price"
onChange={(e)=>setPrice(e.target.value)}
/>

<input
className="border p-2 block mb-2"
placeholder="Location"
onChange={(e)=>setLocation(e.target.value)}
/>

<textarea
className="border p-2 block mb-2"
placeholder="Description"
onChange={(e)=>setDescription(e.target.value)}
/>

<button
onClick={addLand}
className="bg-green-500 text-white px-4 py-2"
>

Add Land

</button>

</div>

);

}