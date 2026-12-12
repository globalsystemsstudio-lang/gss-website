import Link from 'next/link'

export const metadata = {
  title: "Moving to Ghana as a Black American",
  description: "If reconnecting with your roots draws you to Ghana, give everyday life equal time. Pick two areas in Accra near the places you expect to visit each week.",
  alternates: { canonical: 'https://globalsystemsstudio.com/scout-your-move/ghana/' }
}

export default function ScoutPage() {
  return <article style={{maxWidth:850,margin:'auto',padding:'clamp(32px,7vw,84px) 6% 80px',lineHeight:1.65,color:'#23394c'}}>
    <strong style={{color:'#1E5B99'}}>Accra · Housing and belonging</strong>
    <h1 style={{fontSize:'clamp(2rem,5vw,3.6rem)',lineHeight:1.1,color:'#1E5B99',margin:'16px 0'}}>Moving to Ghana as a Black American</h1>
    <p style={{fontSize:'1.2rem',marginBottom:22}}>If reconnecting with your roots draws you to Ghana, give everyday life equal time. Pick two areas in Accra near the places you expect to visit each week.</p>
    <Link className="btn btn-gold" href="/relocation-readiness-quiz/">Get my free readiness score</Link>
    
    <h2 style={{marginTop:42,color:'#1E5B99'}}>What to check before you decide</h2>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Compare the cash due before move-in</h3><p>Ask each landlord for a written quote showing the months due upfront, deposits and who pays for repairs. Divide the full first-year cost by 12.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Build a circle beyond the visit</h3><p>Ask a Ghanaian resident and a Black American newcomer how they found friends, handled cultural misunderstandings and built trust with service providers.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Try a weekday route</h3><p>Time the trip from each rental to the same destination at the hour you would actually leave. Record the fare and the return trip.</p></section>
    <aside style={{background:'#F8F5ED',padding:24,margin:'24px 0'}}>
      <h2>What would change your mind?</h2><p>Bring one deal-breaker and one unanswered question to a free 15-minute call with Charlene.</p>
      <p style={{marginTop:16}}><Link style={{color:'#1E5B99',textDecoration:'underline'}} href="/services/discovery-call/">Book a free Discovery Call →</Link></p>
    </aside>
    <Link href="/scout-your-move/">Explore the proposed Accra pilot →</Link>
  </article>
}
