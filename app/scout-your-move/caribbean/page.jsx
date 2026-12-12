import Link from 'next/link'

export const metadata = {
  title: "Moving to the Caribbean as a Black American",
  description: "Start with a specific island. Compare a week based in Tobago with one based in Trinidad",
  alternates: { canonical: 'https://globalsystemsstudio.com/scout-your-move/caribbean/' }
}

export default function ScoutPage() {
  return <article style={{maxWidth:850,margin:'auto',padding:'clamp(32px,7vw,84px) 6% 80px',lineHeight:1.65,color:'#23394c'}}>
    <strong style={{color:'#1E5B99'}}>Island comparison · Trinidad and Tobago</strong>
    <h1 style={{fontSize:'clamp(2rem,5vw,3.6rem)',lineHeight:1.1,color:'#1E5B99',margin:'16px 0'}}>Moving to the Caribbean as a Black American</h1>
    <p style={{fontSize:'1.2rem',marginBottom:22}}>Start with a specific island. Compare a week based in Tobago with one based in Trinidad. Include the cost of reaching family and services you would use regularly.</p>
    <Link className="btn btn-gold" href="/relocation-readiness-quiz/">Get my free readiness score</Link>
    
    <h2 style={{marginTop:42,color:'#1E5B99'}}>What to check before you decide</h2>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Compare long-term housing</h3><p>Ask for residential lease quotes, separate from nightly rates. Check water storage, cooling costs and internet at each address.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Map care and transport</h3><p>Identify where you would go for routine and specialist visits. Price any inter-island travel, including an overnight stay if needed.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Consider your own ties</h3><p>Ask returning citizens and Black American newcomers about building friendships. Record citizenship and residence questions separately for each household member.</p></section>
    <aside style={{background:'#F8F5ED',padding:24,margin:'24px 0'}}>
      <h2>What would change your mind?</h2><p>Bring one deal-breaker and one unanswered question to a free 15-minute call with Charlene.</p>
      <p style={{marginTop:16}}><Link style={{color:'#1E5B99',textDecoration:'underline'}} href="/services/discovery-call/">Book a free Discovery Call →</Link></p>
    </aside>
    <Link href="/scout-your-move/">Explore the proposed Accra pilot →</Link>
  </article>
}
