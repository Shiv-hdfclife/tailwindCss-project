import React from 'react'


export default function Hero(){
return (
<section id="home" className="py-12 bg-gradient-to-b from-white to-gray-50">
<div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
<div>
<h2 className="text-xl md:text-3xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-teal-400">
Build responsive UIs with Tailwind
</h2>
<p className="mt-4 text-gray-700">A small demo combining buttons, cards, forms, tables and responsive utilities.</p>


<div className="mt-6 flex gap-4">
<button className="rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400 px-4 py-2 transition">Primary</button>
<button className="rounded bg-transparent border border-gray-300 px-4 py-2 hover:bg-gray-50 transition">Secondary</button>
</div>


<ul className="mt-6 list-disc list-inside pl-5">
<li className="hover:text-blue-600">Utility-first styling</li>
<li className="hover:text-blue-600">Responsive modifiers</li>
<li className="hover:text-blue-600">Component composition</li>
</ul>
</div>


<div className="flex justify-center">
<div className="overflow-hidden rounded-lg shadow-lg transform transition-transform duration-200 img-zoom hover:scale-105">
<img src="https://images.unsplash.com/photo-1503264116251-35a269479413?q=80&w=1200&auto=format&fit=crop&s=placeholder" alt="hero" className="w-full h-64 object-cover" />
</div>
</div>
</div>
</section>
)
}