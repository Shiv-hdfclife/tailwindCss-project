import React from 'react'
import Card from './Card'


const demoImg = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop&s=placeholder'


export default function Features(){
return (
<section id="features" className="py-12">
<div className="max-w-6xl mx-auto px-4">
<h2 className="text-2xl font-bold mb-6">Features</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
<Card title="Fast" desc="Small utilities, huge productivity." img={demoImg} />
<Card title="Responsive" desc="Works on mobile and desktop." img={demoImg} />
<Card title="Composable" desc="Mix and match utilities." img={demoImg} />
</div>
</div>
</section>
)
}