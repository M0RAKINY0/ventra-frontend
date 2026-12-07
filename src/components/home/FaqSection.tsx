import { Plus } from "lucide-react"
import { useId, useState } from "react"

// TODO: replace [FEE] with Ventra's ticket fee once it's set.
const questions = [
  {
    question: "Is it free to create an event?",
    answer:
      "Yes. Creating an event is free. If you sell tickets, Ventra keeps a small fee from each paid ticket ([FEE]%). Free events never cost anything.",
  },
  {
    question: "Can I change or cancel my event after it goes live?",
    answer:
      "Yes. Edit the details whenever you need to and the page updates for everyone. If you cancel, every ticket switches to cancelled and each guest gets an email.",
  },
  {
    question: "Can I limit how many people come?",
    answer: "Yes. Set the number of spots when you create the event. Once they are all reserved, booking closes on its own.",
  },
  {
    question: "How do guests get in on the day?",
    answer:
      "Every ticket has a QR code. Open the door view on your phone and scan it. Each code works once, so a forwarded screenshot shows up as already scanned.",
  },
  {
    question: "Who can see my event?",
    answer: "Anyone with the link, and anyone browsing Ventra. Once you publish, the event shows up for people nearby.",
  },
  {
    question: "Do guests need an account?",
    answer:
      "No. Guests book with a name and an email. They can sign in later to keep their tickets in one place.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const idPrefix = useId()

  return (
    <section aria-labelledby="faq-title" className="faq" id="faq">
      <div className="i-wrap faq-inner">
        <div className="faq-copy">
          <h2 className="i-h2" id="faq-title">
            Questions hosts ask.
          </h2>
          <p className="faq-lede">The short answers before you create your first event.</p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => {
            const isOpen = index === openIndex
            const panelId = `${idPrefix}-panel-${index}`
            const buttonId = `${idPrefix}-button-${index}`

            return (
              <div className="faq-item" data-open={isOpen || undefined} key={item.question}>
                <h3 className="faq-question">
                  <button
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    className="faq-toggle"
                    id={buttonId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    type="button"
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="faq-icon">
                      <Plus size={16} strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>
                <div aria-labelledby={buttonId} className="faq-panel" id={panelId} role="region">
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
