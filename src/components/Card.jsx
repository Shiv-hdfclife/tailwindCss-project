import React from 'react'


export default function Card({title, desc, img}){
return (
<div className="bg-white rounded-xl shadow p-4 flex flex-col">
<div className="overflow-hidden rounded-lg">
<img src={img} alt={title} className="w-full h-40 object-cover img-zoom hover:scale-105" />
</div>
<h3 className="mt-4 font-semibold">{title}</h3>
<p className="text-gray-600 mt-2 flex-1">{desc}</p>
<div className="mt-4">
<button className="rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400 px-3 py-2 transition">Action</button>
</div>
</div>
)
}