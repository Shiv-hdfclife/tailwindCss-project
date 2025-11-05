import React from 'react'


export default function Navbar(){
return (
<nav className="bg-white shadow p-4">
<div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-0">
<div className="flex items-center justify-between">
<div className="text-xl font-bold">MyTailwind</div>
</div>


<div className="flex flex-col md:flex-row md:items-center md:space-x-6">
<a href="#home" className="px-2 py-1 rounded hover:bg-gray-100">Home</a>
<a href="#features" className="px-2 py-1 rounded hover:bg-gray-100">Features</a>
<a href="#contact" className="px-2 py-1 rounded hover:bg-gray-100">Contact</a>
</div>
</div>
</nav>
)
}