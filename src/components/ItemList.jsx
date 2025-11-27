import React from 'react'

export default function ItemList({items, onSelect, selectedId}){
  return (
    <div className="list">
      {items.map(it=>(
        <div key={it.id} className="item" onClick={()=>onSelect(it)} style={{border: it.id===selectedId ? '1px solid rgba(6,182,212,0.4)' : undefined}}>
          <div>
            <div style={{fontWeight:700}}>{it.title}</div>
            <div className="small">₹{it.price} • {it.tags.join(', ')}</div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className="btn" onClick={(e)=>{ e.stopPropagation(); alert('Added to cart (dummy)') }}>Add</button>
          </div>
        </div>
      ))}
      {items.length===0 && <div className="small">No items match your search.</div>}
    </div>
  )
}
