"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Listings() {

const [lands, setLands] = useState<any[]>([]);

useEffect(() => {

fetchLands();

}, []);

async function fetchLands() {

const { data, error } = await supabase
.from("lands")
.select("*")
.order("created_at", { ascending: false });

if (data) {

setLands(data);

}

}

return (

<div className="p-10">

<h1 className="text-3xl mb-6">
Browse Lands
</h1>

{lands.map((land) => (

<div
key={land.id}
className="border p-4 mb-4"
>

<h2 className="text-xl font-bold">
{land.title}
</h2>

<p>💰 Price: ৳{land.price}</p>

<p>📍 Location: {land.location}</p>

<p>{land.description}</p>

</div>

))}

</div>

);

}