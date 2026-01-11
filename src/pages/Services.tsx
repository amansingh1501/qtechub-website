import { Helmet } from 'react-helmet-async'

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

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Our Services - Quantum Edu Research Hub</title>
        <meta name="description" content="Comprehensive academic publication services including research writing, guidance, article writing, DOI services, OJS services, web development, and digital marketing." />
      </Helmet>

      {/* Hero Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We provide comprehensive academic publication services to help researchers and scholars publish their work in high-quality journals and conferences.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
    </>
  )
}
