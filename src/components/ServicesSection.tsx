import React from 'react';
import FlowArt, { FlowSection } from './FlowArt';
import SlideInButton from './SlideInButton';

const services = [
  {
    id: 1,
    title: 'Branding & Identity',
    description:
      'We craft bold, memorable brand identities that tell your story and leave a lasting impression.',
    timeline: '2 - 4 weeks',
  },
  {
    id: 2,
    title: 'Web Design',
    description:
      'We build high-performance websites that captivate users and drive results.',
    timeline: '4 - 8 weeks',
  },
  {
    id: 3,
    title: 'UI/UX Design',
    description:
      'We design intuitive, user-centered interfaces that feel polished and efficient.',
    timeline: '3 - 6 weeks',
  },
  {
    id: 4,
    title: 'Motion & Visual Design',
    description:
      'We bring brands to life with motion systems, campaign visuals, and storytelling that make the identity feel alive across every channel.',
    timeline: '2 - 5 weeks',
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="scroll-mt-16 bg-[#1C1C1C] pt-0 pb-20 text-[#ECE8DF] md:scroll-mt-20 md:pb-24">
      <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ECE8DF]" />
            <span className="text-[15px] text-[#ECE8DF]/60">Services</span>
          </div>
          <h2 className="text-[45px] font-normal leading-none tracking-[-1px] md:text-[72px]">
            What we offer.
          </h2>
        </div>
        <p className="max-w-sm text-[16px] leading-[22px] text-[#ECE8DF]/55 md:text-right">
          We specialize in creating bold, high-impact digital experiences that set brands apart.
        </p>
      </div>

      <div className="relative left-1/2 -ml-[50vw] w-screen overflow-x-clip bg-[#1C1C1C]">
        <FlowArt aria-label="Our services">
          {services.map((service, index) => (
            <FlowSection
              key={service.id}
              aria-label={`${service.title} service`}
              className={index % 2 === 1 ? 'bg-[#ECE8DF]' : 'bg-[#1C1C1C]'}
            >
              <article className={`relative flex h-full w-full flex-col justify-between overflow-hidden px-6 py-8 md:px-12 md:py-10 lg:px-20 ${index % 2 === 1 ? 'bg-[#ECE8DF] text-[#1C1C1C]' : 'bg-[#1C1C1C] text-[#ECE8DF]'}`}>
                <div className={`relative flex items-center justify-between border-b pb-4 text-xs uppercase tracking-[0.18em] md:text-sm ${index % 2 === 1 ? 'border-[#1C1C1C]/20 text-[#1C1C1C]/60' : 'border-[#ECE8DF]/20 text-[#ECE8DF]/60'}`}>
                  <span>MAGICVIBE — SERVICES</span>
                  <span>{String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
                </div>

                <div className="relative max-w-4xl py-10">
                  <p className={`mb-5 text-xs uppercase tracking-[0.24em] md:text-sm ${index % 2 === 1 ? 'text-[#1C1C1C]/60' : 'text-[#ECE8DF]/60'}`}>
                    Service {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-[clamp(2.75rem,8vw,7.5rem)] font-normal leading-[0.9] tracking-[-0.06em]">
                    {service.title}
                  </h3>
                  <p className={`mt-6 max-w-2xl text-base leading-relaxed md:text-xl ${index % 2 === 1 ? 'text-[#1C1C1C]/75' : 'text-[#ECE8DF]/75'}`}>
                    {service.description}
                  </p>
                </div>

                <div className={`relative flex items-center justify-between border-t pt-4 ${index % 2 === 1 ? 'border-[#1C1C1C]/20' : 'border-[#ECE8DF]/20'}`}>
                  <span className={`text-xs uppercase tracking-[0.18em] ${index % 2 === 1 ? 'text-[#1C1C1C]/55' : 'text-[#ECE8DF]/55'}`}>Typical timeline</span>
                  <span className="text-base md:text-lg">{service.timeline}</span>
                </div>
              </article>
            </FlowSection>
          ))}
        </FlowArt>
      </div>

      <div className="mt-6">
        <SlideInButton
          text="Start the Project"
          href="/contact"
          variant="primary"
          className="w-full justify-center rounded-lg px-6 py-5 text-lg font-medium md:w-auto"
        />
      </div>
    </section>
  );
};

export default ServicesSection;
