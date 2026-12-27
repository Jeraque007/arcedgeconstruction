import SEO from '../components/SEO'
import './Terms.css'

const sections = [
  {
    title: '1. Quotations',
    content: 'All quotations provided by Arc Edge Construction are valid for 30 days from the date of issue unless otherwise stated. Quotations are based on the scope of work as discussed and documented at the time of assessment. Any additional work requested after acceptance will be quoted separately. Arc Edge Construction reserves the right to revise quotations if material costs change significantly before acceptance.'
  },
  {
    title: '2. Acceptance',
    content: 'Work will only commence upon written acceptance of the quotation by the client. Acceptance may be communicated via email, WhatsApp, or signed quotation document. By accepting a quotation, the client agrees to all terms and conditions outlined herein. Verbal agreements are not binding unless confirmed in writing.'
  },
  {
    title: '3. Deposits & Payment',
    content: 'A deposit of 50% of the quoted amount is required before work commences, unless otherwise agreed in writing. The remaining balance is due upon completion of the work unless a payment schedule has been arranged. Payment can be made via EFT, cash, or card. All invoices must be settled within 7 days of completion. Late payments may incur interest at 2% per month on outstanding amounts.'
  },
  {
    title: '4. Delivery of Materials',
    content: 'Where materials are supplied by Arc Edge Construction, delivery timelines are subject to supplier availability. Arc Edge Construction will not be held liable for delays caused by third-party suppliers. The client will be notified of any material delays that may affect the project timeline. Materials remain the property of Arc Edge Construction until full payment is received.'
  },
  {
    title: '5. Project Completion',
    content: 'Estimated completion dates are provided in good faith but are subject to weather conditions, material availability, and unforeseen site conditions. Arc Edge Construction will communicate any changes to the expected timeline. A project is considered complete when the agreed scope of work has been fulfilled to the specified standard. The client will be invited to inspect the work upon completion.'
  },
  {
    title: '6. Warranty & Defects',
    content: 'Arc Edge Construction provides a workmanship warranty as per the scope of each project (details specified on the quotation). The warranty covers defects in workmanship only and does not extend to normal wear and tear, misuse, or damage caused by third parties. Warranty claims must be submitted in writing within the warranty period. Arc Edge Construction will assess and rectify valid warranty claims at no additional cost.'
  },
  {
    title: '7. Variations & Additional Work',
    content: 'Any changes to the original scope of work must be agreed upon in writing. Additional work will be quoted separately and is subject to a separate acceptance. Arc Edge Construction reserves the right to adjust timelines when variations are requested. No additional work will proceed without written confirmation from the client.'
  },
  {
    title: '8. Cancellation & Refunds',
    content: 'If the client wishes to cancel after acceptance, written notice must be provided. Deposits are non-refundable once materials have been ordered or work has commenced. If cancellation occurs before any work or material procurement, a refund may be issued less a 15% administration fee. Arc Edge Construction reserves the right to cancel a project with reasonable notice if the client fails to meet their obligations.'
  },
  {
    title: '9. Site Access & Conditions',
    content: 'The client must provide safe and reasonable access to the work site. Arc Edge Construction is not responsible for damage to items not disclosed or moved by the client prior to commencement. The client is responsible for obtaining any necessary permissions, permits, or body corporate approvals required for the work. Arc Edge Construction will take reasonable care to protect the client property during work.'
  },
  {
    title: '10. Complaints & Disputes',
    content: 'Any complaints must be lodged in writing within 7 days of project completion. Arc Edge Construction will investigate and respond to all complaints within 14 business days. We are committed to resolving disputes amicably and professionally. If a dispute cannot be resolved between parties, it may be referred to mediation in accordance with South African law. All disputes are subject to the jurisdiction of the South African courts.'
  },
  {
    title: '11. Limitation of Liability',
    content: 'Arc Edge Construction liability is limited to the value of the contract. We are not liable for indirect, consequential, or incidental damages. Force majeure events (natural disasters, pandemics, government regulations) relieve Arc Edge Construction of obligations for the duration of such events. The client assumes responsibility for ensuring that all pre-existing structural or service conditions are disclosed prior to work commencing.'
  },
  {
    title: '12. Health & Safety',
    content: 'Arc Edge Construction complies with the Occupational Health and Safety Act (OHS Act 85 of 1993) and all relevant South African construction regulations. Our workers are equipped with appropriate personal protective equipment (PPE). The client must disclose any known hazards on the property prior to commencement of work.'
  },
  {
    title: '13. Governing Law',
    content: 'These terms and conditions are governed by the laws of the Republic of South Africa, including but not limited to the Consumer Protection Act (No. 68 of 2008), the National Building Regulations and Building Standards Act (No. 103 of 1977), and the Housing Consumers Protection Measures Act (No. 95 of 1998) where applicable.'
  }
]

export default function Terms() {
  return (
    <div className="terms-page">
      <SEO
        title="Terms & Conditions"
        path="/terms"
        description="Arc Edge Construction terms and conditions - quotations, payments, warranties, and dispute resolution according to South African construction standards."
      />

      <section className="terms-hero">
        <div className="terms-hero-glow"></div>
        <div className="terms-hero-content">
          <h1>Terms &amp; Conditions</h1>
          <p>Construction terms and conditions in accordance with South African standards and regulations.</p>
        </div>
      </section>

      <section className="terms-content-section">
        <div className="terms-container">
          <div className="terms-intro glow-card">
            <p>
              These terms and conditions apply to all quotations, agreements, and work undertaken by
              Arc Edge Construction (Pty) Ltd. By engaging our services, you agree to be bound by these terms.
              Last updated: July 2026.
            </p>
          </div>

          {sections.map((section, i) => (
            <div key={i} className="terms-block">
              <h2>{section.title}</h2>
              <p>{section.content}</p>
            </div>
          ))}

          <div className="terms-contact glow-card">
            <h3>Questions About Our Terms?</h3>
            <p>Contact us if you need clarification on any of our terms and conditions.</p>
            <div className="terms-contact-details">
              <a href="tel:0829660061">&#9742; 082 966 0061</a>
              <a href="mailto:quote@arcedgeconstruction.co.za">&#9993; quote@arcedgeconstruction.co.za</a>
            </div>
          </div>
          <p className="terms-reg">ArcEdge Construction (Pty) Ltd | Reg. 2026/586057/07</p>
        </div>
      </section>
    </div>
  )
}