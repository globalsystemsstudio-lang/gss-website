import Link from 'next/link'

export const metadata = {
  title: "Retiring abroad on a monthly budget",
  description: "Choose a city and start with the income you can count on each month. Set aside annual travel and emergency costs before deciding how much rent feels comfortable.",
  alternates: { canonical: 'https://globalsystemsstudio.com/scout-your-move/retire-abroad/' }
}

export default function ScoutPage() {
  return <article style={{maxWidth:850,margin:'auto',padding:'clamp(32px,7vw,84px) 6% 80px',lineHeight:1.65,color:'#23394c'}}>
    <strong style={{color:'#1E5B99'}}>Retirement · Income, care and independence</strong>
    <h1 style={{fontSize:'clamp(2rem,5vw,3.6rem)',lineHeight:1.1,color:'#1E5B99',margin:'16px 0'}}>Retiring abroad on a monthly budget</h1>
    <p style={{fontSize:'1.2rem',marginBottom:22}}>Choose a city and start with the income you can count on each month. Set aside annual travel and emergency costs before deciding how much rent feels comfortable.</p>
    <Link className="btn btn-gold" href="/relocation-readiness-quiz/">Get my free readiness score</Link>
    
    <h2 style={{marginTop:42,color:'#1E5B99'}}>What to check before you decide</h2>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Test a higher-cost month</h3><p>Add rent, groceries, transport and care. Then add a surprise flight home. How much would you need to draw from savings?</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Practice a day without driving</h3><p>Time the trip from a rental to a clinic, pharmacy and supermarket. Ask about accessible entrances and evening transport.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Take home a list of calls</h3><p>Write down which benefit, insurance and prescription questions need answers from your providers before you sign a lease.</p></section>
    <aside style={{background:'#F8F5ED',padding:24,margin:'24px 0'}}>
      <h2>What would change your mind?</h2><p>Bring one deal-breaker and one unanswered question to a free 15-minute call with Charlene.</p>
      <p style={{marginTop:16}}><Link style={{color:'#1E5B99',textDecoration:'underline'}} href="/services/discovery-call/">Book a free Discovery Call →</Link></p>
    </aside>
    <Link href="/scout-your-move/">Explore the proposed Accra pilot →</Link>
  </article>
}
