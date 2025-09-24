"use client";
import { useEffect } from "react";
import "../AboutPage.css"; // import the separate CSS file
import Footer from "@component/Footer";

export default function AboutPage() {
    
   useEffect(() => {
    

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.animationPlayState = "running";
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document
      .querySelectorAll(
        ".section-header, .story-content, .image-container, .team-section"
      )
      .forEach((el) => observer.observe(el));

 



    // Team card hover effect
   document.querySelectorAll<HTMLElement>(".team-card").forEach((card) => {
  card.style.transition = "transform 0.3s ease"; // set default transition
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) rotateY(5deg)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) rotateY(0deg)";
  });
});


    // Floating circle parallax
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const circles = document.querySelectorAll(".floating-circle");
      circles.forEach((circle, index) => {
        const speed = (index + 1) * 0.5;
        (circle as HTMLElement).style.transform = `translateY(${scrollY * speed}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Team members array
  const team = [
    {
      initials: "SM",
      name: "Sarah Mitchell",
      role: "Founder & CEO",
      desc:
        "With over 20 years in real estate, Sarah founded our company with a vision to revolutionize property transactions through personalized service and innovative technology.",
    },
    {
      initials: "MJ",
      name: "Michael Johnson",
      role: "Senior Sales Director",
      desc:
        "Michael leads our sales team with expertise in luxury properties and commercial real estate, ensuring every client receives top-tier service and results.",
    },
    {
      initials: "ER",
      name: "Emma Rodriguez",
      role: "Marketing Specialist",
      desc:
        "Emma's creative marketing strategies and digital expertise help showcase properties in their best light, reaching the right buyers at the right time.",
    },
  ];

  return (
    <section className="about-section">
      {/* Floating circles */}
      <div className="floating-elements">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
      </div>

      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Our Story</h2>
          <p className="section-subtitle">
            We've been transforming dreams into addresses for over two decades,
            connecting families with their perfect homes and investors with
            exceptional opportunities.
          </p>
        </div>

        <div className="content-grid">
          <div className="story-content">
            <h3>Building Dreams Since 2001</h3>
            <p className="story-text">
              What started as a small family business has grown into one of the
              region's most trusted real estate agencies. Our passion for
              connecting people with their perfect properties drives everything
              we do.
            </p>
            <p className="story-text">
              We believe that buying or selling a home is more than just a
              transaction—it's a life-changing journey. That's why we're
              committed to providing personalized service, expert market
              knowledge, and unwavering support throughout every step of the
              process.
            </p>
            </div>

            <div className="highlight-stats ">
              <div
                className="stat-item"
               
              >
                <span className="stat-number" >
                  2000
                </span>
                <span className="stat-label">Homes Sold</span>
              </div>
              <div
                className="stat-item"
                
              >
                <span className="stat-number" >
                  95
                </span>
                <span className="stat-label">% Satisfaction</span>
              </div>
              <div
                className="stat-item"
              
              >
                <span className="stat-number" >
                  22
                </span>
                <span className="stat-label">Years Experience</span>
              </div>
            </div>
          </div>

          <div className="image-container">
            <img
              src="/assets/interior/livingroom1.webp"
              alt="Modern Real Estate Office"
              className="main-image"
            />
            <div className="image-overlay">
              <h4 className="text-black">Our Modern Approach</h4>
              
              <p>Combining traditional values with cutting-edge technology to deliver exceptional results.</p>
            </div>
          </div>
        </div>

        <div className="team-section">
          <h3 className="team-title">Meet Our Expert Team</h3>
          <hr/>
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-avatar">{member.initials}</div>
                <h4 className="team-name">{member.name}</h4>
                <p className="team-role">{member.role}</p>
                <p className="team-description">{member.desc}</p>
              </div>
            ))}
          </div>
        
      </div>
       <Footer/>
    </section>
   
  );
}
