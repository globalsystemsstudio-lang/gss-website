import Link from 'next/link'

export const metadata = {
  title: "Scout Your Move | Accra, Ghana scouting trip",
  description: "Could you see yourself living in Accra on an ordinary Tuesday? Spend five days testing two neighborhoods against your real budget, routines and priorities. This pilot is designed with Black Americans considering a move to Ghana in mind.",
  alternates: { canonical: 'https://globalsystemsstudio.com/scout-your-move/' }
}

export default function ScoutPage() {
  return <article style={{maxWidth:850,margin:'auto',padding:'clamp(32px,7vw,84px) 6% 80px',lineHeight:1.65,color:'#23394c'}}>
    <strong style={{color:'#1E5B99'}}>Accra, Ghana · Proposed 5-day pilot for 10 travelers</strong>
    <h1 style={{fontSize:'clamp(2rem,5vw,3.6rem)',lineHeight:1.1,color:'#1E5B99',margin:'16px 0'}}>Scout Your Move</h1>
    <p style={{fontSize:'1.2rem',marginBottom:22}}>Could you see yourself living in Accra on an ordinary Tuesday? Spend five days testing two neighborhoods against your real budget, routines and priorities. This pilot is designed with Black Americans considering a move to Ghana in mind.</p>
    <Link className="btn btn-gold" href="/services/discovery-call/">Book a free Discovery Call</Link>
    <p style={{marginTop:16}}>Mention “Accra” on the call. We are gathering interest only. Dates, hosts, tours and appointments are unconfirmed. No deposits or reservations.</p>
    <h2 style={{marginTop:42,color:'#1E5B99'}}>Your proposed five days in Accra</h2>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Day 1 · Walk the neighborhood</h3><p>Start at a possible home. Time the walk to groceries, a pharmacy and a transport stop. Repeat the route in the evening.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Day 2 · Tour two rentals</h3><p>Ask for a written breakdown of rent, advance payments, utilities and maintenance. Compare noise and water access.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Day 3 · Plan a bank visit</h3><p>Bring questions about account documents and fees. If an appointment is unavailable, collect the bank’s published checklist.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Day 4 · Meet a local attorney</h3><p>Discuss residency and lease questions with a Ghanaian lawyer, subject to availability. Identify what you still need in writing.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Day 5 · Hear from Black expats</h3><p>We hope to meet local residents and Black Americans living in Accra. Ask what surprised them after six months, then compare your notes.</p></section>
    <aside style={{background:'#F8F5ED',padding:24,margin:'24px 0'}}>
      <h2>What would the package cost?</h2><p>We plan to include the Clarity Session, currently $497 USD on its own. The full trip price is still being worked out. Please wait for written details about flights, lodging, transportation, professional fees and cancellation terms before making travel plans.</p>
      <p style={{marginTop:16}}><Link style={{color:'#1E5B99',textDecoration:'underline'}} href="/relocation-readiness-quiz/">Take the free readiness quiz →</Link></p>
    </aside>
    <h2>Explore your move</h2><p style={{marginTop:14}}><Link href="/scout-your-move/ghana/">Moving to Ghana as a Black American →</Link></p><p style={{marginTop:14}}><Link href="/scout-your-move/portugal/">Moving to Portugal as a Black American →</Link></p><p style={{marginTop:14}}><Link href="/scout-your-move/mexico/">Moving to Mexico as a Black American →</Link></p><p style={{marginTop:14}}><Link href="/scout-your-move/caribbean/">Moving to the Caribbean as a Black American →</Link></p><p style={{marginTop:14}}><Link href="/scout-your-move/retire-abroad/">Retiring abroad on a monthly budget →</Link></p><p style={{marginTop:14}}><Link href="/scout-your-move/remote-work-abroad/">Moving abroad as a remote worker →</Link></p>
  </article>
}
