'use client';
import React, { useState } from 'react';
import { Star, Phone, Mail, MapPin } from 'lucide-react';

const PropertyManagementSite = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      text: "I had a property I couldn't sell and 'tried' to be a landlord. I wish I would have turned this property over to the Equity Team years ago. They are professional, honest, and quick to answer any questions you have.",
      author: "Mark M."
    },
    {
      text: "Outstanding service and attention to detail. The team handled everything professionally.",
      author: "Sarah J."
    },
    {
      text: "Best decision we made for our rental properties. Highly recommend!",
      author: "Tom R."
    }
  ];

  const services = [
    { name: 'TENANT SCREENING', active: true },
    { name: 'PROPERTY MARKETING', active: false },
    { name: 'LEASING AGREEMENT', active: false },
    { name: 'MOVE-IN INSPECTIONS', active: false },
    { name: 'REGULAR PROPERTY INSPECTIONS', active: false },
    { name: 'RENT COLLECTION', active: false },
    { name: 'MAINTENANCE & REPAIRS', active: false }
  ];

  const blogPosts = [
    { title: 'Renting vs Selling in Cincinnati', image: 'blog-cincinnati.png' },
    { title: 'Is it Time to Hire a Professional Property Manager?', image: 'blog-manager.png' },
    { title: '17 Reasons to Hire a Property Manager in Your Cincinnati Rental', image: 'blog-reasons.png' }
  ];

  const areas = [
    'Cincinnati', 'Mason', 'Miamiport', 'Mount Lookout', 'Hyde Park', 'Oakley', 'Indian Hill',
    'Terrace Park', 'Dayton', 'Blue Ash', 'Huronvale', 'Hamilton', 'Middletown', 'East Walnut Hills',
    'Columbia Tusculum', 'Montgomery', 'Kenwood', 'Mt Adams', 'Pleasant Ridge', 'Loveland',
    'Deer Park', 'Silverton', 'Forest Park', 'Northside', 'Madisonville'
  ];

  return (
    <div className="bg-black text-white font-sans">
      {/* Hero Section */}
      <div className="relative min-h-screen bg-cover bg-center" style={{backgroundImage: "url('hero-house.png')"}}>
        <div className="absolute inset-0 bg-opacity-50"></div>
        <div className="relative z-10 container mx-auto px-4 min-h-screen flex flex-col justify-center items-center text-center">
          <p className="text-xs md:text-sm tracking-widest mb-4 md:mb-8">HELPING PEOPLE & PROPERTIES PROSPER</p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-8">
            <span className="text-yellow-500">GREATER CINCINNATI</span><br/>
            <span className="text-yellow-500">PROPERTY MANAGEMENT</span>
          </h1>
          <p className="text-lg md:text-2xl italic mb-12 md:mb-16 text-gray-200">"Let us treat your property like it's our own!"</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-16 w-full max-w-5xl mt-8 md:mt-16">
            <div>
              <p className="text-xs tracking-widest mb-2 text-gray-300">EXPERIENCE SINCE</p>
              <p className="text-2xl md:text-4xl lg:text-5xl font-bold text-yellow-500">2003</p>
            </div>
            <div>
              <p className="text-xs tracking-widest mb-2 text-gray-300">TRANSACTIONS</p>
              <p className="text-2xl md:text-4xl lg:text-5xl font-bold text-yellow-500">3000+</p>
            </div>
            <div>
              <p className="text-xs tracking-widest mb-2 text-gray-300">CUSTOMER SATISFACTION</p>
              <p className="text-2xl md:text-4xl lg:text-5xl font-bold text-yellow-500">98%</p>
            </div>
            <div>
              <p className="text-xs tracking-widest mb-2 text-gray-300">ASSETS MANAGED</p>
              <p className="text-2xl md:text-4xl lg:text-5xl font-bold text-yellow-500">$100M+</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-black py-16 md:py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-xs tracking-widest text-yellow-500 mb-3 md:mb-4">REVIEWS</p>
          <h2 className="text-3xl md:text-4xl font-light mb-8 md:mb-12">TESTIMONIALS</h2>
          
          <div className="flex justify-center mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 md:w-6 h-4 md:h-6 fill-yellow-500 text-yellow-500 mx-1" />
            ))}
          </div>
          
          <p className="text-base md:text-lg mb-4 md:mb-6 leading-relaxed text-gray-300">
            "{testimonials[activeTestimonial].text}"
          </p>
          <p className="text-yellow-500 font-semibold mb-8">
            {testimonials[activeTestimonial].author}
          </p>
          
          <div className="flex justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-2 md:w-3 h-2 md:h-3 rounded-full transition-all ${i === activeTestimonial ? 'bg-yellow-500 w-8' : 'bg-gray-600'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Property Management Section */}
      <div className="bg-black py-16 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="border-l-2 border-yellow-500 pl-4 mb-6 md:mb-8">
                <p className="text-xs tracking-widest text-yellow-500 mb-2">RESIDENTIAL</p>
                <h2 className="text-2xl md:text-4xl font-light">Property Management</h2>
              </div>
              
              <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
              </p>
              
              <p className="text-gray-400 mb-6 md:mb-8 text-sm md:text-base">
                Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button className="bg-yellow-500 text-black px-6 py-2 md:py-3 font-semibold hover:bg-yellow-600 transition text-sm md:text-base">
                  LEARN MORE
                </button>
                <button className="border border-white px-6 py-2 md:py-3 font-semibold hover:bg-white hover:text-black transition text-sm md:text-base">
                  PRICING & COMPARISON
                </button>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <img 
                src="property-management.png" 
                alt="Property Management"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Property Listings Section */}
      <div className="bg-black py-16 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <img 
                src="family-property.png" 
                alt="Property Listings"
                className="w-full h-auto rounded-lg"
              />
            </div>
            
            <div className="order-1 md:order-2">
              <div className="border-l-2 border-yellow-500 pl-4 mb-6 md:mb-8">
                <p className="text-xs tracking-widest text-yellow-500 mb-2">FIND YOUR HOME</p>
                <h2 className="text-2xl md:text-4xl font-light">Property Listings</h2>
              </div>
              
              <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
              </p>
              
              <p className="text-gray-400 mb-6 md:mb-8 text-sm md:text-base">
                Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button className="bg-yellow-500 text-black px-6 py-2 md:py-3 font-semibold hover:bg-yellow-600 transition text-sm md:text-base">
                  FOR RENT
                </button>
                <button className="border border-white px-6 py-2 md:py-3 font-semibold hover:bg-white hover:text-black transition text-sm md:text-base">
                  FOR SALE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expert Property Management Section */}
      <div className="bg-white text-black py-16 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-6xl mx-auto mb-12 md:mb-16">
            <div className="order-2 md:order-1">
              <div className="border-l-2 border-yellow-500 pl-4 mb-6 md:mb-8">
                <p className="text-xs tracking-widest text-yellow-500 mb-2">WHAT WE DO</p>
                <h2 className="text-2xl md:text-4xl font-light">Expert Property<br/>Management</h2>
              </div>
              
              <p className="text-gray-600 mb-4 md:mb-6 text-sm md:text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
              </p>
              
              <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
                Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.
              </p>
              
              <button className="border-2 border-black px-6 py-2 md:py-3 text-sm md:text-base font-semibold hover:bg-black hover:text-white transition">
                LEARN MORE
              </button>
            </div>
            
            <div className="order-1 md:order-2">
              <img 
                src="luxury-home.png" 
                alt="Expert Management"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-5xl mx-auto">
            <img src="nar-logo.png" alt="NAR" className="h-10 md:h-12 object-contain" />
            <img src="narpm-logo.png" alt="NARPM" className="h-10 md:h-12 object-contain" />
            <img src="pro-logo.png" alt="PRO" className="h-10 md:h-12 object-contain" />
            <img src="allpm-logo.png" alt="ALL PM" className="h-10 md:h-12 object-contain" />
          </div>
        </div>
      </div>

      {/* Free Rental Analysis CTA */}
      <div className="relative bg-cover bg-center py-16 md:py-20 px-4" style={{backgroundImage: "url('rental-analysis-bg.png')"}}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 container mx-auto text-center">
          <p className="text-xs tracking-widest text-yellow-500 mb-4">MANAGE MY PROPERTY</p>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-light mb-6 md:mb-8">Get Your Free Rental Analysis</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes.
          </p>
          <button className="border-2 border-white px-6 md:px-8 py-2 md:py-3 text-sm md:text-base font-semibold hover:bg-white hover:text-black transition">
            CONTACT US
          </button>
        </div>
      </div>

      {/* Services Section */}
      <div className="bg-white text-black py-16 md:py-20 px-4">
        <div className="container mx-auto text-center">
          <p className="text-xs tracking-widest text-yellow-500 mb-3 md:mb-4">SERVICES</p>
          <h2 className="text-2xl md:text-4xl font-light mb-12 md:mb-16">DISCOVER OUR PROPERTY<br/>MANAGEMENT SERVICES</h2>
          
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12 md:mb-16">
            {services.map((service, i) => (
              <button
                key={i}
                className={`px-3 md:px-6 py-2 md:py-3 text-xs md:text-sm font-semibold transition-all ${
                  service.active 
                    ? 'border-b-2 border-yellow-500 text-black' 
                    : 'text-gray-500 hover:text-black'
                }`}
              >
                {service.name}
              </button>
            ))}
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <div className="border border-gray-200 p-6 md:p-8 text-left rounded">
              <h3 className="text-lg md:text-xl font-semibold mb-4">Property Marketing</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Every application undergoes careful screening, with background and financial checks designed to keep your interests protected.
              </p>
            </div>
            
            <div className="border border-gray-200 p-6 md:p-8 text-left rounded">
              <h3 className="text-lg md:text-xl font-semibold mb-4">Tenant Screening</h3>
              <p className="text-gray-600 mb-6 text-sm md:text-base">
                Every application undergoes careful screening, with background and financial checks designed to keep your interests protected. Thanks to our thorough screening process, we attract responsible, high-quality tenants who can pay their rent on time and abide by the terms of the lease.
              </p>
              <button className="border border-black px-6 py-2 text-xs md:text-sm font-semibold hover:bg-black hover:text-white transition">
                SCHEDULE A CALL
              </button>
            </div>
            
            <div className="border border-gray-200 p-6 md:p-8 text-left rounded">
              <h3 className="text-lg md:text-xl font-semibold mb-4">Leasing Agreement</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Every application undergoes careful screening, with background and financial checks designed to keep your interests protected.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Posts Section */}
      <div className="bg-white text-black py-16 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex justify-center items-center gap-2 md:gap-4 mb-4">
              <div className="w-8 md:w-16 h-px bg-yellow-500"></div>
              <div className="w-3 md:w-4 h-3 md:h-4 border-2 border-yellow-500 transform rotate-45"></div>
              <div className="w-8 md:w-16 h-px bg-yellow-500"></div>
            </div>
            <p className="text-xs tracking-widest text-yellow-500 mb-3 md:mb-4">LATEST</p>
            <h2 className="text-2xl md:text-4xl font-light">LATEST POSTS</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {blogPosts.map((post, i) => (
              <div key={i} className="relative group cursor-pointer overflow-hidden rounded">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-64 md:h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h3 className="text-white text-base md:text-xl font-semibold">{post.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-black py-16 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <p className="text-xs tracking-widest text-yellow-500 mb-4">GOT QUESTIONS?</p>
              <h2 className="text-2xl md:text-4xl font-light mb-8">CONTACT US</h2>
              
              <div className="space-y-6 mb-8">
                <div>
                  <p className="text-xs tracking-widest text-yellow-500 mb-2">Investor Support Services, LLC DBA ET</p>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-sm md:text-base">ADDRESS</p>
                      <p className="text-gray-400 text-sm">11427 Reed Hartman Hwy<br/>Blue Ash, OH 45241</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm md:text-base">PHONE</p>
                    <p className="text-gray-400 text-sm">1(513)444-4010</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm md:text-base">EMAIL</p>
                    <p className="text-gray-400 text-sm">info@equityteam.com</p>
                  </div>
                </div>
              </div>
              
              <p className="text-xs text-gray-400 mb-2">Ohio Licensed Real Estate Broker</p>
              <p className="text-yellow-500 font-semibold">#2012001994</p>
            </div>
            
            <div>
              <img 
                src="contact-map.png" 
                alt="Location Map"
                className="w-full h-64 md:h-96 object-cover rounded"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-8 mb-8 md:mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
               
                <img 
                  src="/logo.png" 
                  alt="EquityTeam Logo" 
                  className="h-6 md:h-10 object-contain"
                />
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-black text-xs md:text-sm font-semibold">f</div>
                <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-black text-xs md:text-sm font-semibold">in</div>
                <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-black text-xs md:text-sm font-semibold">t</div>
                <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-black text-xs md:text-sm font-semibold">in</div>
              </div>
            </div>
            
            <div className="text-left">
              <h4 className="font-semibold mb-4 text-sm md:text-base text-yellow-500">SERVICES</h4>
              <ul className="space-y-2 text-xs md:text-sm text-gray-400">
                <li><a href="#" className="hover:text-yellow-500">Property Management</a></li>
                <li><a href="#" className="hover:text-yellow-500">Pricing</a></li>
                <li><a href="#" className="hover:text-yellow-500">Careers</a></li>
              </ul>
            </div>
            
            <div className="text-left">
              <h4 className="font-semibold mb-4 text-sm md:text-base text-yellow-500">COMPANY</h4>
              <ul className="space-y-2 text-xs md:text-sm text-gray-400">
                <li><a href="#" className="hover:text-yellow-500">About Us</a></li>
                <li><a href="#" className="hover:text-yellow-500">Careers</a></li>
                <li><a href="#" className="hover:text-yellow-500">Feedback</a></li>
                <li><a href="#" className="hover:text-yellow-500">Contact</a></li>
                <li><a href="#" className="hover:text-yellow-500">Area Served</a></li>
              </ul>
            </div>
            
            <div className="text-left">
              <h4 className="font-semibold mb-4 text-sm md:text-base text-yellow-500">RESOURCES</h4>
              <ul className="space-y-2 text-xs md:text-sm text-gray-400">
                <li><a href="#" className="hover:text-yellow-500">Resident Referral Program</a></li>
                <li><a href="#" className="hover:text-yellow-500">Owner Portal</a></li>
                <li><a href="#" className="hover:text-yellow-500">Resident Portal</a></li>
                <li><a href="#" className="hover:text-yellow-500">Owners / Investors Blog</a></li>
                <li><a href="#" className="hover:text-yellow-500">Tenants Blog</a></li>
              </ul>
            </div>
            
            <div className="text-left">
              <h4 className="font-semibold mb-4 text-sm md:text-base text-yellow-500">LEGAL</h4>
              <ul className="space-y-2 text-xs md:text-sm text-gray-400">
                <li><a href="#" className="hover:text-yellow-500">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-yellow-500">Accessibility Disclosure</a></li>
                <li><a href="#" className="hover:text-yellow-500">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-yellow-500">Real Estate Investing & Tax Disclosure</a></li>
                <li><a href="#" className="hover:text-yellow-500">Equal Opportunity Disclosure</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 mb-8">
            <h4 className="font-semibold mb-4 text-sm md:text-base">AREAS WE SERVE</h4>
            <div className="flex flex-wrap gap-2 md:gap-4 text-xs md:text-sm text-gray-400">
              {areas.map((area, i) => (
                <span key={i} className="hover:text-yellow-500 cursor-pointer">{area}</span>
              ))}
            </div>
          </div>
          
          <div className="text-center text-xs md:text-sm text-gray-500">
            Copyright © Investor Support Services, LLC DBA ET EquityTeam 2018 - present
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PropertyManagementSite;