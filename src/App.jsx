import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import DataTable from './components/DataTable'
import ContactForm from './components/ContactForm'


export default function App(){
return (
<div className="min-h-screen bg-gray-50 text-gray-800">
<Navbar />
<main>
<Hero />
<Features />


<section className="max-w-6xl mx-auto px-4 py-8">
<h2 className="text-2xl font-semibold mb-4">Cards Grid</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
<div className="bg-white rounded-lg shadow p-4">
<h3 className="font-semibold">Card Title</h3>
<p className="text-sm text-gray-600 mt-2">Short description goes here.</p>
<div className="mt-4">
<button className="rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400 px-3 py-2 transition">Action</button>
</div>
</div>


<div className="bg-white rounded-lg shadow p-4">
<h3 className="font-semibold">Card Title</h3>
<p className="text-sm text-gray-600 mt-2">Short description goes here.</p>
<div className="mt-4">
<button className="rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400 px-3 py-2 transition">Action</button>
</div>
</div>


<div className="bg-white rounded-lg shadow p-4">
<h3 className="font-semibold">Card Title</h3>
<p className="text-sm text-gray-600 mt-2">Short description goes here.</p>
<div className="mt-4">
<button className="rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400 px-3 py-2 transition">Action</button>
</div>
</div>
</div>
</section>


<DataTable />
<ContactForm />
</main>


<footer className="py-6 text-center text-sm text-gray-600">
© {new Date().getFullYear()} Tailwind Vite Demo
</footer>
</div>
)
}