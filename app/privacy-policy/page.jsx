export const metadata = {
  title: "Privacy Policy | Magic Glove Window Cleaning",
  description: "How Magic Glove Window Cleaning collects, uses and protects customer and website visitor information.",
  alternates: { canonical: "https://www.magicglovecleaning.com/privacy-policy" },
};

const sections = [
  ["Information we collect", "When you request an estimate, contact us, or submit a Facebook or Instagram lead form, we may collect your name, phone number, email address, city, ZIP code, property address, service preferences, property details, preferred contact method and any comments or photos you choose to provide. Our website and advertising tools may also collect IP addresses, device and browser information, referring pages, cookie identifiers, page views and interactions, including completed estimate requests."],
  ["How we use information", "We use information to respond to inquiries, prepare estimates, communicate by phone, text or email about requested services, schedule and perform work, maintain customer records, prevent misuse, and measure and improve our website and advertising. Submitting an estimate request does not require agreeing to unrelated promotional messages."],
  ["Who receives information", "We may share information with providers that help us operate our business, including Vercel for website hosting, Supabase for customer record storage, Resend for estimate email delivery, and Meta and Google for advertising and measurement. Facebook and Instagram lead forms are also subject to Meta’s own privacy practices. We may disclose information when required by law or to protect legal rights and safety. We use lead contact details to serve customers, not as a contact list for sale to unrelated businesses. Advertising technologies may involve sharing online identifiers and activity with advertising partners."],
  ["California do not track disclosures and advertising", "Our website uses Meta Pixel and Google Ads tags to measure visits and successful estimate requests and help evaluate advertising. These tools may use cookies or similar technologies. Third parties may collect information about your online activities over time and across different websites. Our website does not currently implement a separate response to browser Do Not Track signals. You can manage cookies in your browser and advertising preferences through the providers linked below."],
  ["Retention and security", "We retain information as needed to respond to inquiries, provide services, maintain business records, resolve disputes and meet legal obligations. We take reasonable measures to protect information, but no electronic storage or transmission method can guarantee absolute security."],
  ["Your choices and privacy requests", "You can contact us to request access to, correction of, or deletion of your personal information, or to ask us to stop contacting you. We may need to verify your identity and retain information required for legitimate business or legal purposes. We will honor applicable privacy rights. You can reply STOP to a text message to request no further texts."],
  ["Children", "Our services and estimate forms are intended for adults. We do not knowingly collect personal information from children under 13. Please contact us if you believe a child has submitted information."],
  ["Changes to this policy", "We will post updates on this page and revise the effective date. Material changes will be identified by a notice on this page."],
];

export default function PrivacyPolicy() {
  return (
    <main style={{maxWidth: 820, margin: "0 auto", padding: "32px 18px 56px"}}>
      <header style={{marginBottom: 24}}>
        <a href="/" style={{fontWeight: 800}}>Magic Glove Window Cleaning</a>
      </header>
      <article className="card" style={{padding: "clamp(20px, 5vw, 42px)", lineHeight: 1.7, overflowWrap: "anywhere"}}>
        <h1 style={{fontSize: "clamp(30px, 5vw, 44px)"}}>Privacy Policy</h1>
        <p className="muted">Effective December 1, 2026</p>
        <p>Magic Glove Window Cleaning respects your privacy. This policy explains how we handle information from our website, social media lead forms, and customer inquiries, including window cleaning and holiday lighting services.</p>
        {sections.map(([heading, body]) => (
          <section key={heading} style={{marginTop: 26}}>
            <h2 style={{fontSize: 21, lineHeight: 1.3, marginBottom: 8}}>{heading}</h2>
            <p style={{marginTop: 0}}>{body}</p>
            {heading.startsWith("California") && <p style={{display: "flex", flexWrap: "wrap", gap: "8px 18px"}}>
              <a style={{textDecoration: "underline"}} href="https://www.facebook.com/privacy/policy/">Meta privacy policy</a>
              <a style={{textDecoration: "underline"}} href="https://www.facebook.com/adpreferences/">Meta ad preferences</a>
              <a style={{textDecoration: "underline"}} href="https://policies.google.com/privacy">Google privacy policy</a>
              <a style={{textDecoration: "underline"}} href="https://myadcenter.google.com/">Google ad settings</a>
            </p>}
          </section>
        ))}
        <section style={{marginTop: 26}}>
          <h2 style={{fontSize: 21}}>Contact us</h2>
          <p>Magic Glove Window Cleaning<br/>
          Email: <a style={{textDecoration: "underline"}} href="mailto:info@magicglovecleaning.com">info@magicglovecleaning.com</a><br/>
          Phone: <a style={{textDecoration: "underline"}} href="tel:+18189424177">(818) 942-4177</a></p>
        </section>
        <a className="btnOutline" href="/">Back to website</a>
      </article>
    </main>
  );
}
