import React from 'react'


export default function DataTable(){
const rows = [
['Item A', 'Category 1', 'Active'],
['Item B', 'Category 2', 'Inactive'],
['Item C', 'Category 3', 'Active'],
['Item D', 'Category 1', 'Pending'],
]


return (
<section className="py-8">
<div className="max-w-6xl mx-auto px-4">
<h2 className="text-xl font-semibold mb-4">Data Table</h2>
<div className="overflow-x-auto rounded-lg shadow">
<table className="min-w-full table-zebra border-collapse">
<thead>
<tr className="bg-gray-100">
<th className="text-left p-3 border">Name</th>
<th className="text-left p-3 border">Category</th>
<th className="text-left p-3 border">Status</th>
</tr>
</thead>
<tbody>
{rows.map((r, i) => (
<tr key={i} className="hover:bg-gray-50">
<td className="p-3 border">{r[0]}</td>
<td className="p-3 border">{r[1]}</td>
<td className="p-3 border">{r[2]}</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
</section>
)
}