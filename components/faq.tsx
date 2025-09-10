import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "How do I book a trip with you?",
      answer:
        "You can book a trip by browsing our tour packages, selecting your preferred dates, and completing the booking process online. Our team will then contact you to confirm details.",
    },
    {
      question: "What is included in the tour packages?",
      answer:
        "Our tour packages typically include accommodation, transportation, guided tours, and some meals. Specific inclusions vary by package and are clearly listed on each tour page.",
    },
    {
      question: "What if I need to cancel my booking?",
      answer:
        "We offer flexible cancellation policies depending on the tour and timing. Please refer to our cancellation policy or contact our support team for specific details about your booking.",
    },
    {
      question: "Do you offer group discounts?",
      answer:
        "Yes, we offer special rates for group bookings of 6 or more people. Contact our team for customized group packages and pricing.",
    },
    {
      question: "Are your tours family-friendly?",
      answer:
        "Many of our tours are designed to be family-friendly. We clearly indicate age recommendations and family suitability on each tour page.",
    },
    {
      question: "Can I customize my travel itinerary?",
      answer:
        "We specialize in creating customized travel experiences. Contact our travel experts to discuss your preferences and create a personalized itinerary.",
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our travel services and booking process.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
