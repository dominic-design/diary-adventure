
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

const teamMembers = [
  {
    name: "Dominic Komeno",
    position: "Founder & CEO",
    image: "https://picsum.photos/id/64/300/300",
    bio: "With over 10 years of experience in web development and digital marketing, Dominic founded Domax Web Solutions to help businesses establish a strong online presence."
  },
  {
    name: "Jane Smith",
    position: "Lead Designer",
    image: "https://picsum.photos/id/65/300/300",
    bio: "Jane brings creativity and user-centered design thinking to every project, ensuring websites are both beautiful and functional."
  },
  {
    name: "Michael Johnson",
    position: "SEO Specialist",
    image: "https://picsum.photos/id/66/300/300",
    bio: "Michael stays on top of the latest SEO trends to help clients improve their search rankings and online visibility."
  },
  {
    name: "Sarah Williams",
    position: "Web Developer",
    image: "https://picsum.photos/id/67/300/300",
    bio: "Sarah's expertise in front-end and back-end development ensures our clients receive technically sound and innovative solutions."
  }
];

const milestones = [
  {
    year: 2018,
    title: "Domax Web Solutions Founded",
    description: "Started as a small web design agency with a focus on helping local businesses."
  },
  {
    year: 2019,
    title: "Expanded Services",
    description: "Added SEO and digital marketing services to provide comprehensive solutions for clients."
  },
  {
    year: 2020,
    title: "Team Growth",
    description: "Expanded our team of designers and developers to handle increasing client demands."
  },
  {
    year: 2021,
    title: "100th Client Milestone",
    description: "Celebrated our 100th successful client project with a range of businesses across multiple industries."
  },
  {
    year: 2022,
    title: "International Expansion",
    description: "Started working with international clients, expanding our reach beyond local markets."
  },
  {
    year: 2023,
    title: "Award-Winning Agency",
    description: "Recognized as a top web design agency with awards for design excellence and client satisfaction."
  }
];

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About Domax Web Solutions</h1>
            <p className="text-xl max-w-2xl mx-auto">
              We're passionate about helping businesses establish a powerful online presence through 
              innovative web design and effective digital marketing strategies.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  Domax Web Solutions was founded with a simple mission: to help businesses of all sizes 
                  establish a strong online presence that drives real results.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  What started as a small web design agency has grown into a comprehensive digital solutions 
                  provider, offering everything from custom website development to SEO and digital marketing services.
                </p>
                <p className="text-lg text-muted-foreground">
                  Throughout our journey, we've maintained our commitment to quality, innovation, and client 
                  satisfaction, helping hundreds of businesses achieve their online goals and reach their target audiences effectively.
                </p>
              </div>
              <div>
                <img 
                  src="https://picsum.photos/id/20/800/600" 
                  alt="Domax Web Solutions team" 
                  className="rounded-lg shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-accent">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="text-4xl text-primary mb-4">🚀</div>
                <h3 className="text-xl font-bold mb-4">Innovation</h3>
                <p className="text-muted-foreground">
                  We constantly explore new technologies and approaches to deliver cutting-edge solutions that 
                  keep our clients ahead of the competition.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="text-4xl text-primary mb-4">🤝</div>
                <h3 className="text-xl font-bold mb-4">Collaboration</h3>
                <p className="text-muted-foreground">
                  We believe in working closely with our clients, understanding their unique needs, and building 
                  long-term relationships based on trust and mutual success.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="text-4xl text-primary mb-4">💯</div>
                <h3 className="text-xl font-bold mb-4">Excellence</h3>
                <p className="text-muted-foreground">
                  We're committed to delivering exceptional quality in every project, paying attention to details 
                  and going above and beyond to exceed client expectations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-40 h-40 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-primary mb-4">{member.position}</p>
                  <p className="text-muted-foreground">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 bg-accent">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Journey</h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-8 md:text-right md:ml-auto md:mr-1/2' : 'md:pl-8 md:ml-1/2'} md:w-1/2`}>
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute md:left-0 md:right-0 md:top-5 md:-ml-[9px] md:mr-auto md:w-4 md:h-4 md:rounded-full md:bg-primary" style={{ [index % 2 === 0 ? 'right' : 'left']: '-9px' }}></div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <span className="inline-block bg-primary text-white text-sm font-bold px-3 py-1 rounded mb-2">
                      {milestone.year}
                    </span>
                    <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
