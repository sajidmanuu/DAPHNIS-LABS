import React from 'react'

function Peg({active, label}) {
  return <div style={{
    width:18, height:18, borderRadius:9, background: active ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
    display:'inline-block', margin:'2px'
  }} title={label}></div>
}

export default function RoundViewer({round}) {
  if(!round) return <div>No round</div>
  const rows = round.rows || 12
  return (
    <div>
      <div className="small">Bin: {round.binIndex} • Drop: {round.dropColumn}</div>
      <div style={{marginTop:12}}>
        {Array.from({length:rows}).map((_,r)=>{
          const decision = round.pathJson && round.pathJson[r]
          return (
            <div key={r} style={{marginBottom:6}}>
              <div style={{fontSize:13,fontWeight:700}}>Row {r+1} — {decision || '-'}</div>
              <div>
                {/* show peg row visually */}
                {Array.from({length:r+1}).map((__,i)=>{
                  const active = (i === Math.min((round.pathJson||[]).slice(0,r).filter(x=>x==='R').length, r))
                  return <Peg key={i} active={false} label={i}/>
                })}
              </div>
            </div>
          )
        })}
      </div>
      <div style={{marginTop:12}}>
        <button className="btn" onClick={()=>navigator.clipboard?.writeText(JSON.stringify(round))}>Copy JSON</button>
      </div>
    </div>
  )
}
