import { Helmet } from 'react-helmet-async'
import { Users, Award, Globe, BookOpen } from 'lucide-react'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us - Quantum Edu Research Hub</title>
        <meta name="description" content="Learn about Quantum Edu Research Hub, our mission to support researchers worldwide, and our commitment to quality academic publishing." />
      </Helmet>

      {/* Hero Section */}
      <div className="py-16 bg-light-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About Quantum Edu Research Hub
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Empowering researchers worldwide with professional publication services and expert guidance for academic excellence.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-700 mb-6">
                At Quantum Edu Research Hub, we are dedicated to bridging the gap between groundbreaking research and global recognition. Our mission is to provide comprehensive publication services that help researchers, academics, and institutions share their discoveries with the world.
              </p>
              <p className="text-gray-700 mb-6">
                We believe that every piece of quality research deserves to be published in reputable journals and conferences. Our team of experienced professionals works tirelessly to ensure that your research reaches the right audience through the most appropriate publication channels.
              </p>
              <p className="text-gray-700">
                With our extensive network of journals, conferences, and indexing services, we have successfully helped thousands of researchers across 180+ countries publish their work in globally recognized platforms.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Professional team collaboration"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Users className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">10,000+</h3>
              <p className="text-gray-600">Satisfied Customers</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Globe className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">180+</h3>
              <p className="text-gray-600">Countries Served</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <BookOpen className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">5,000+</h3>
              <p className="text-gray-600">Articles Published</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Award className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">500+</h3>
              <p className="text-gray-600">Partner Journals</p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-700">
                We maintain the highest standards in all our services, ensuring that every publication meets international quality benchmarks.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Integrity</h3>
              <p className="text-gray-700">
                We operate with complete transparency and honesty, building trust with our clients through ethical business practices.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation</h3>
              <p className="text-gray-700">
                We continuously evolve our services to meet the changing needs of the academic community and leverage new technologies.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Meet the experts who make it all possible
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Publication Specialists</h3>
              <p className="text-gray-700 mb-4">
                Our team of publication specialists brings decades of experience in academic publishing, journal management, and peer review processes.
              </p>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
                alt="Publication specialists at work"
                className="rounded-lg w-full"
              />
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Research Advisors</h3>
              <p className="text-gray-700 mb-4">
                Our research advisors hold advanced degrees in various fields and provide expert guidance on research methodology, writing, and publication strategies.
              </p>
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
                alt="Research advisors in discussion"
                className="rounded-lg w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
