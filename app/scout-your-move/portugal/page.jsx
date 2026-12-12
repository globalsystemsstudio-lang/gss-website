import Link from 'next/link'

export const metadata = {
  title: "Moving to Portugal as a Black American",
  description: "Compare a Lisbon neighborhood with one along a commuter route. Put the same grocery run, evening social event and housing budget to the test in both places.",
  alternates: { canonical: 'https://globalsystemsstudio.com/scout-your-move/portugal/' }
}

export default function ScoutPage() {
  return <article style={{maxWidth:850,margin:'auto',padding:'clamp(32px,7vw,84px) 6% 80px',lineHeight:1.65,color:'#23394c'}}>
    <strong style={{color:'#1E5B99'}}>Lisbon · Life beyond the city center</strong>
    <h1 style={{fontSize:'clamp(2rem,5vw,3.6rem)',lineHeight:1.1,color:'#1E5B99',margin:'16px 0'}}>Moving to Portugal as a Black American</h1>
    <p style={{fontSize:'1.2rem',marginBottom:22}}>Compare a Lisbon neighborhood with one along a commuter route. Put the same grocery run, evening social event and housing budget to the test in both places.</p>
    <Link className="btn btn-gold" href="/relocation-readiness-quiz/">Get my free readiness score</Link>
    
    <h2 style={{marginTop:42,color:'#1E5B99'}}>What to check before you decide</h2>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Check the return journey</h3><p>Look up the last train after your event. Add a backup ride to your budget and walk the route from the station.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Ask about belonging</h3><p>Speak separately with Black Portuguese residents and Black Americans who have moved there. Ask where they feel welcome and how language affects everyday errands.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Inspect the rental</h3><p>Ask about heating, moisture and winter utility bills. Request a sample lease to review with a qualified local adviser.</p></section>
    <aside style={{background:'#F8F5ED',padding:24,margin:'24px 0'}}>
      <h2>What would change your mind?</h2><p>Bring one deal-breaker and one unanswered question to a free 15-minute call with Charlene.</p>
      <p style={{marginTop:16}}><Link style={{color:'#1E5B99',textDecoration:'underline'}} href="/services/discovery-call/">Book a free Discovery Call →</Link></p>
    </aside>
    <Link href="/scout-your-move/">Explore the proposed Accra pilot →</Link>
  </article>
}
