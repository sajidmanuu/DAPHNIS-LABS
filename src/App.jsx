import React, { useState } from 'react'
import { users, items, rounds } from './data'
import ItemList from './components/ItemList'
import RoundViewer from './components/RoundViewer'

export default function App(){
  const [selectedItem, setSelectedItem] = useState(items[0])
  const [selectedUser, setSelectedUser] = useState(users[0])
  const [search, setSearch] = useState('')

  const filtered = items.filter(it => it.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="app">
      <div className="header">
        <h1 style={{margin:0}}>DAPHNIS LABS </h1>
        <div className="controls">
          <select className="select" value={selectedUser.id} onChange={e=>setSelectedUser(users.find(u=>u.id===e.target.value))}>
            {users.map(u=> <option key={u.id} value={u.id}>{u.name} — {u.role}</option>)}
          </select>
        </div>
      </div>

      <div className="grid">
        <div>
          <div className="card" style={{marginBottom:12}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <strong>Available Items</strong>
              <div style={{display:'flex',gap:8}}>
                <input className="input" placeholder="search..." value={search} onChange={e=>setSearch(e.target.value)} />
                <button className="btn" onClick={()=>{ setSearch(''); setSelectedItem(items[0]) }}>Reset</button>
              </div>
            </div>

            <ItemList items={filtered} onSelect={setSelectedItem} selectedId={selectedItem?.id} />
          </div>

          <div className="card" style={{marginTop:12}}>
            <h3 style={{marginTop:0}}>Rounds (static)</h3>
            {rounds.map(r=>(
              <div key={r.id} className="item" style={{marginBottom:8}}>
                <div>
                  <div style={{fontWeight:700}}>{r.id} — bin {r.binIndex}</div>
                  <div className="small">drop: {r.dropColumn} • {new Date(r.createdAt).toLocaleString()}</div>
                </div>
                <div>
                  <button className="btn" onClick={()=>alert('Open Round viewer on the right (select)')}>View</button>
                </div>
              </div>
            ))}
          </div>

        </div>

        <div>
          <div className="card">
            <h3 style={{marginTop:0}}>Selected Item</h3>
            {selectedItem ? (
              <div>
                <div style={{fontSize:20,fontWeight:700}}>{selectedItem.title}</div>
                <div className="small">Price: ₹{selectedItem.price}</div>
                <div style={{marginTop:12}}>
                  <button className="btn" onClick={()=>alert('Pretend purchase API call — using dummy arrays only')}>Buy</button>
                </div>
              </div>
            ) : <div>No item selected</div>}
          </div>

          <div className="card" style={{marginTop:12}}>
            <h3 style={{marginTop:0}}>Round Replay</h3>
            <RoundViewer round={rounds[0]} />
          </div>

          <div className="footer card" style={{marginTop:12}}>
            <div><strong>Logged in as:</strong> {selectedUser.name} • <span className="small">{selectedUser.email}</span></div>
            <div style={{marginTop:8}} className="small">(see <code>src/data.js</code>).</div>
          </div>
        </div>
      </div>
    </div>
  )
}
