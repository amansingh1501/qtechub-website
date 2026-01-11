import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Mail } from 'lucide-react'

// Import indexing partner images
import sciJournalLogo from '../assets/indexing-partners/sci-journal.webp'
import doajLogo from '../assets/indexing-partners/doaj.webp'
import webOfScienceLogo from '../assets/indexing-partners/web-of-science.webp'
import scopusLogo from '../assets/indexing-partners/scopus.webp'
import googleScholarLogo from '../assets/indexing-partners/google-scholar.webp'
import pubmedLogo from '../assets/indexing-partners/pubmed.webp'
import springerLogo from '../assets/indexing-partners/springer.webp'
import compendexLogo from '../assets/indexing-partners/compendex.webp'

const indexingPartners = [
  { name: 'SCI Journal', logo: sciJournalLogo },
  { name: 'DOAJ', logo: doajLogo },
  { name: 'Web of Science', logo: webOfScienceLogo },
  { name: 'Scopus', logo: scopusLogo },
  { name: 'Google Scholar', logo: googleScholarLogo },
  { name: 'PubMed', logo: pubmedLogo },
  { name: 'Springer', logo: springerLogo },
  { name: 'Compendex', logo: compendexLogo },
]

const services = [
  {
    id: '01',
    title: 'RESEARCH PAPERS WRITING',
    description: 'Research Papers Writing / Books / Journal Publications - Peer Review / WoS / Scopus / SCI / ABDC',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
  },
  {
    id: '02',
    title: 'PATENT SERVICES',
    description: 'Patent Filling, Publishing and Granting 100% (National - Indian & International - USA, Australia, Canada and New Zealand)',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
  },
  {
    id: '03',
    title: 'COPYRIGHT & TRADEMARK',
    description: 'Copyright & Trademark Granting 100% from IPR - Government of India',
    image: 'https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
  },
  {
    id: '04',
    title: 'Ph.D. SERVICES',
    description: 'Ph.D. Synopsis - Thesis / Dissertation Writing / Overseas Education Providers',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
  },
  {
    id: '05',
    title: 'SOFTWARE TOOLS',
    description: "Software's Such as Turnitin AI, QuillBot, SPSS, IEEE ACCESS as Lowest Price (Used for Writing Research Papers in a refined Manner)",
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
  },
]

const processSteps = [
  'Select a journal from the provided list.',
  'Prepare your article in Microsoft Word format (.docx only).',
  'Ensure the document includes the following details for all authors: Full Name, Designation, Department Name, University/Institution Name, State & Country, Email ID',
  'All details must be included in a single Word document.',
  'Send your submission via email to: submissions@qtechhub.in',
  'Review your paper',
  'Copyright Form',
  'Payment Process',
  'Once the article is successfully published, you will receive: The publication URL, The PDF file of the published paper, Volume No and Issue No',
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Quantum Edu Research Hub - Academic Journal Publication & Research Services | qtechub.in</title>
        <meta name="description" content="Leading academic publication services for researchers worldwide. Publish your research in top-tier indexed journals across computer science, medical sciences, social sciences, and natural sciences." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-light-blue py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Quantum Edu Research Hub
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8">
              Premier publication services for your research in globally cited journals across all academic disciplines
            </p>
            <Link to="/contact">
              <button className="bg-primary-blue hover:bg-secondary-blue text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Professional team collaboration"
                className="rounded-lg shadow-lg w-full h-64 object-cover mb-6"
              />
              <div className="text-primary-blue text-6xl font-bold mb-2">01</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">REACH</h3>
              <p className="text-gray-700">
                Extensive services in diverse fields, serving 10,000+ customers in 180+ countries
              </p>
            </div>
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Academic guidance and mentorship"
                className="rounded-lg shadow-lg w-full h-64 object-cover mb-6"
              />
              <div className="text-primary-blue text-6xl font-bold mb-2">02</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">GUIDANCE</h3>
              <p className="text-gray-700">
                Expert guidance from experienced researchers and publication specialists
              </p>
            </div>
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Trust and partnership handshake"
                className="rounded-lg shadow-lg w-full h-64 object-cover mb-6"
              />
              <div className="text-primary-blue text-6xl font-bold mb-2">03</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">TRUST</h3>
              <p className="text-gray-700">
                Trusted by thousands of researchers worldwide for quality publication services
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Access</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <Link to="/services" className="block p-4 bg-primary-blue/10 rounded-lg hover:bg-primary-blue/20 transition-colors">
                <div className="text-primary-blue font-semibold">Our Services</div>
                <div className="text-sm text-gray-600">Publication support</div>
              </Link>
              <Link to="/about" className="block p-4 bg-primary-blue/10 rounded-lg hover:bg-primary-blue/20 transition-colors">
                <div className="text-primary-blue font-semibold">About Us</div>
                <div className="text-sm text-gray-600">Learn about us</div>
              </Link>
              <Link to="/faq" className="block p-4 bg-primary-blue/10 rounded-lg hover:bg-primary-blue/20 transition-colors">
                <div className="text-primary-blue font-semibold">FAQ</div>
                <div className="text-sm text-gray-600">Common questions</div>
              </Link>
              <Link to="/contact" className="block p-4 bg-primary-blue/10 rounded-lg hover:bg-primary-blue/20 transition-colors">
                <div className="text-primary-blue font-semibold">Contact Us</div>
                <div className="text-sm text-gray-600">Get expert guidance</div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="text-primary-blue text-xl font-bold mb-2">{service.id}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-700 text-sm">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publication Process Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Publication Process</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-light-blue rounded-lg p-8">
              <div className="space-y-6">
                {processSteps.map((step, index) => (
                  <div key={index} className="flex items-start">
                    <div className="bg-primary-blue text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 text-sm font-medium flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      {step.includes('submissions@qtechhub.in') ? (
                        <div className="text-gray-700">
                          <p className="mb-2">Send your submission via email to:</p>
                          <div className="flex items-center gap-2 bg-white p-3 rounded-lg border">
                            <Mail className="h-4 w-4 text-primary-blue" />
                            <a href="mailto:submissions@qtechhub.in" className="text-primary-blue font-medium hover:underline">
                              submissions@qtechhub.in
                            </a>
                          </div>
                        </div>
                      ) : (
                        <p className="text-gray-700">{step}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Indexing Partners Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Indexing Partners
            </h2>
          </div>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-x">
              {indexingPartners.map((partner, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center justify-center mx-8"
                  style={{ minWidth: '200px' }}
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-40 max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
              {indexingPartners.map((partner, index) => (
                <div
                  key={`duplicate-${index}`}
                  className="flex-shrink-0 flex items-center justify-center mx-8"
                  style={{ minWidth: '200px' }}
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-40 max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Resources Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Popular Resources</h2>
            <p className="text-gray-600 mb-6">
              Explore our most accessed research and publication resources
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">Research Guidelines</h3>
              <p className="text-gray-600 text-sm mb-4">Step-by-step guide for academic publishing</p>
              <Link to="/services" className="text-primary-blue hover:text-secondary-blue font-medium text-sm">
                Learn more →
              </Link>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">Expert Consultation</h3>
              <p className="text-gray-600 text-sm mb-4">Get personalized guidance for your research</p>
              <Link to="/contact" className="text-primary-blue hover:text-secondary-blue font-medium text-sm">
                Contact us →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
