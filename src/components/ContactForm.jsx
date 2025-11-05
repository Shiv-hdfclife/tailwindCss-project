import React from 'react'


export default function ContactForm(){
return (
<section id="contact" className="py-8 bg-white">
<div className="max-w-3xl mx-auto px-4">
<h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
<form className="space-y-4">
<div>
<label className="block text-sm font-medium mb-1">Name</label>
<input className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="Your name" />
</div>


<div>
<label className="block text-sm font-medium mb-1">Email</label>
<input type="email" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="you@example.com" />
</div>


<div>
<label className="block text-sm font-medium mb-1">Password</label>
<input type="password" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="password" />
</div>


<div>
<button type="submit" className="rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400 px-4 py-2 transition">Submit</button>
</div>
</form>
</div>
</section>
)
}