import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    question: 'What types of journals do you work with?',
    answer: 'We work with a wide variety of journals across multiple disciplines including Science, Technology, Engineering, Mathematics, Medicine, Social Sciences, and Humanities. Our journals are indexed in major databases such as Scopus, Web of Science, PubMed, and Google Scholar.',
  },
  {
    question: 'How long does the publication process take?',
    answer: 'The publication timeline varies depending on the journal and field of study. Typically, it takes 2-6 months from submission to publication. We provide regular updates throughout the process and work to expedite publication wherever possible.',
  },
  {
    question: 'What are your publication fees?',
    answer: 'Publication fees vary based on the journal, field of study, and specific requirements. We provide transparent pricing and work with authors to find journals that fit their budget. Contact us for a detailed quote based on your specific needs.',
  },
  {
    question: 'Do you provide writing and editing services?',
    answer: 'Yes, we offer comprehensive writing and editing services including manuscript preparation, proofreading, formatting, and language editing. Our team of expert editors ensures your research meets international publication standards.',
  },
  {
    question: 'How do I know if a journal is legitimate?',
    answer: 'We only work with legitimate, peer-reviewed journals that are indexed in recognized databases. We verify journal authenticity, check editorial boards, and ensure proper peer review processes are in place before recommending any journal.',
  },
  {
    question: 'Can you help with conference paper submissions?',
    answer: 'Absolutely! We assist with conference paper submissions, abstract submissions, and conference proceedings. We have partnerships with reputable conferences across various fields and can help you find the right venue for your research.',
  },
  {
    question: 'What is DOI and do you provide DOI services?',
    answer: 'DOI (Digital Object Identifier) is a unique identifier for academic publications that ensures permanent access to your work. Yes, we provide DOI registration services for all published articles to enhance their visibility and citability.',
  },
  {
    question: 'Do you offer refunds if my paper is rejected?',
    answer: 'We have a transparent refund policy. If your paper is rejected due to our error or if we fail to deliver the promised service, we offer partial or full refunds based on the circumstances. Please review our refund policy for detailed terms.',
  },
  {
    question: 'How do I track the progress of my submission?',
    answer: 'We provide regular updates via email and phone throughout the publication process. You can also contact our support team at any time for status updates. We maintain complete transparency about the progress of your submission.',
  },
  {
    question: 'What support do you provide after publication?',
    answer: 'After publication, we provide ongoing support including citation tracking, impact factor monitoring, and assistance with promoting your published work. We also help with any post-publication inquiries or corrections if needed.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <>
      <Helmet>
        <title>FAQ - Quantum Edu Research Hub</title>
        <meta name="description" content="Find answers to frequently asked questions about Quantum Edu Research Hub, our publication process, fees, and support services." />
      </Helmet>

      {/* Hero Section */}
      <div className="py-16 bg-light-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Find answers to common questions about our publication services, process, and support.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 last:border-b-0">
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-4 flex justify-between items-center text-left hover:text-primary-blue transition-colors"
                  >
                    <span className="font-medium text-gray-900">{faq.question}</span>
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5 text-primary-blue flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>
                  {openIndex === index && (
                    <div className="pb-4 text-gray-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Our team is here to help you with any additional questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919810180179"
                className="bg-primary-blue hover:bg-secondary-blue text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Call Us: +91 9810180179
              </a>
              <a
                href="mailto:contactus@qtechub.in"
                className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
