import Link from 'next/link'

export const metadata = {
  title: "Moving to Mexico as a Black American",
  description: "A furnished vacation rental tells you little about a long-term lease. Spend a weekday in each neighborhood and collect comparable prices in pesos.",
  alternates: { canonical: 'https://globalsystemsstudio.com/scout-your-move/mexico/' }
}

export default function ScoutPage() {
  return <article style={{maxWidth:850,margin:'auto',padding:'clamp(32px,7vw,84px) 6% 80px',lineHeight:1.65,color:'#23394c'}}>
    <strong style={{color:'#1E5B99'}}>Mexico City · Comparing two neighborhoods</strong>
    <h1 style={{fontSize:'clamp(2rem,5vw,3.6rem)',lineHeight:1.1,color:'#1E5B99',margin:'16px 0'}}>Moving to Mexico as a Black American</h1>
    <p style={{fontSize:'1.2rem',marginBottom:22}}>A furnished vacation rental tells you little about a long-term lease. Spend a weekday in each neighborhood and collect comparable prices in pesos.</p>
    <Link className="btn btn-gold" href="/relocation-readiness-quiz/">Get my free readiness score</Link>
    
    <h2 style={{marginTop:42,color:'#1E5B99'}}>What to check before you decide</h2>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Request two quotes</h3><p>Compare furnished and unfurnished units. Record deposits, guarantor requirements, maintenance and internet separately.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Test the daily routine</h3><p>Ride your likely commute, buy a familiar basket of groceries and ask a pharmacy a question in Spanish. Note where you need language help.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Listen to different experiences</h3><p>Ask Black Americans and Afro-Mexican residents who wish to share about local social spaces, discrimination and finding reliable services.</p></section>
    <aside style={{background:'#F8F5ED',padding:24,margin:'24px 0'}}>
      <h2>What would change your mind?</h2><p>Bring one deal-breaker and one unanswered question to a free 15-minute call with Charlene.</p>
      <p style={{marginTop:16}}><Link style={{color:'#1E5B99',textDecoration:'underline'}} href="/services/discovery-call/">Book a free Discovery Call →</Link></p>
    </aside>
    <Link href="/scout-your-move/">Explore the proposed Accra pilot →</Link>
  </article>
}
