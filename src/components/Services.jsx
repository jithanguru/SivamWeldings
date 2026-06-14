import { Shield, PenTool, Truck, Hammer, Flame, Layers } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <PenTool />,
      title: "TIG Welding",
      desc: "High-precision welding perfect for clean, intricate work. We specialize in TIG welding for Aluminum, Stainless Steel, and exotic metals."
    },
    {
      icon: <Shield />,
      title: "Arc (Stick) Welding",
      desc: "Heavy-duty structural welding. Ideal for thick materials, carbon steel, and cast iron in rugged or outdoor environments."
    },
    {
      icon: <Flame />,
      title: "Gas Welding & Brazing",
      desc: "Oxy-acetylene welding offering precise heat control. Perfect for specialized repairs, pipe work, and joining distinct metals."
    },
    {
      icon: <Layers />,
      title: "Materials & Fabrication",
      desc: "Custom metalwork exactly to your specifications. We expertly handle Carbon Steel, Aluminum alloys, Stainless Steel, and more."
    }
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container">
        <h2 className="section-title">
          Our <span>Expertise</span>
        </h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card glass-panel animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
