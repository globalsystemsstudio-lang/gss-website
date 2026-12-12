import Link from 'next/link'

export const metadata = {
  title: "Moving abroad as a remote worker",
  description: "Start with written employer or client approval for your destination. List the work authorization and tax questions you need a qualified adviser to check.",
  alternates: { canonical: 'https://globalsystemsstudio.com/scout-your-move/remote-work-abroad/' }
}

export default function ScoutPage() {
  return <article style={{maxWidth:850,margin:'auto',padding:'clamp(32px,7vw,84px) 6% 80px',lineHeight:1.65,color:'#23394c'}}>
    <strong style={{color:'#1E5B99'}}>Remote work · Test a full workday</strong>
    <h1 style={{fontSize:'clamp(2rem,5vw,3.6rem)',lineHeight:1.1,color:'#1E5B99',margin:'16px 0'}}>Moving abroad as a remote worker</h1>
    <p style={{fontSize:'1.2rem',marginBottom:22}}>Start with written employer or client approval for your destination. List the work authorization and tax questions you need a qualified adviser to check.</p>
    <Link className="btn btn-gold" href="/relocation-readiness-quiz/">Get my free readiness score</Link>
    
    <h2 style={{marginTop:42,color:'#1E5B99'}}>What to check before you decide</h2>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Translate your calendar</h3><p>Map the earliest and latest meetings into local time for January and July. Mark any conflict with childcare, sleep or transport.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Test the exact address</h3><p>With permission, run a video call during peak hours. Check upload speed, noise and mobile reception in the room you would use.</p></section>
    <section style={{borderTop:'1px solid #C8A832',padding:'20px 0',marginTop:12}}><h3 style={{color:'#1E5B99'}}>Price your backup</h3><p>Walk to a coworking space. Ask about private booths, opening hours and day passes. Add those costs to rent and internet.</p></section>
    <aside style={{background:'#F8F5ED',padding:24,margin:'24px 0'}}>
      <h2>What would change your mind?</h2><p>Bring one deal-breaker and one unanswered question to a free 15-minute call with Charlene.</p>
      <p style={{marginTop:16}}><Link style={{color:'#1E5B99',textDecoration:'underline'}} href="/services/discovery-call/">Book a free Discovery Call →</Link></p>
    </aside>
    <Link href="/scout-your-move/">Explore the proposed Accra pilot →</Link>
  </article>
}
