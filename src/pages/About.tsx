import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Target, Eye, Award, Users, TrendingUp, Shield } from "lucide-react";
import lineArtTeam from "@/assets/line-art-team.svg";
import lineArtTechnology from "@/assets/line-art-technology.svg";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header Section */}
      <section className="bg-accent py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading font-bold text-5xl mb-6 text-foreground">
              About Us
            </h1>
            <p className="text-xl text-foreground/80">
              Dedicated to helping healthcare providers achieve financial success through expert revenue cycle management.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="font-heading font-bold text-4xl mb-6 text-foreground">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-foreground/80">
                <p>
                  Physician Revenue Group was founded with a clear mission: to help healthcare providers navigate the increasingly complex world of medical billing and revenue cycle management.
                </p>
                <p>
                  We understand that running a medical practice requires focus on patient care, not paperwork. That's why we've built a team of billing experts, certified coders, and revenue cycle specialists who handle the financial side of healthcare with precision and expertise.
                </p>
                <p>
                  Over the years, we've worked with hundreds of practices across multiple specialties, consistently delivering higher collection rates, faster payments, and reduced administrative burden. Our approach combines industry expertise with technology-driven processes to maximize your practice's financial performance.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <img 
                src={lineArtTeam} 
                alt="Dedicated team of medical billing experts" 
                className="w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card>
              <CardContent className="pt-6">
                <Target className="w-12 h-12 text-secondary mb-4" />
                <h3 className="font-heading font-bold text-2xl mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower healthcare providers with comprehensive revenue cycle solutions that maximize profitability while maintaining compliance and reducing administrative complexity.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <Eye className="w-12 h-12 text-secondary mb-4" />
                <h3 className="font-heading font-bold text-2xl mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the most trusted partner for medical practices seeking to optimize their revenue cycle, known for accuracy, transparency, and exceptional service.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Values */}
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading font-bold text-3xl mb-8 text-center text-foreground">
              Our Core Values
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Award className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-xl mb-3">Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  We maintain the highest standards in billing accuracy and compliance.
                </p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-xl mb-3">Partnership</h3>
                <p className="text-sm text-muted-foreground">
                  We work collaboratively with practices as an extension of their team.
                </p>
              </div>
              <div className="text-center">
                <Eye className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-xl mb-3">Transparency</h3>
                <p className="text-sm text-muted-foreground">
                  We provide clear reporting and open communication at all times.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Approach */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-4xl mb-4 text-foreground">
                Our Team Approach
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Every client is assigned a dedicated team of specialists who understand your practice's unique needs and work as an extension of your staff.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-heading font-semibold text-xl mb-3">Certified Professional Coders</h3>
                  <p className="text-sm text-muted-foreground">
                    Our team includes certified professional coders (CPC, CCS) with specialty-specific expertise who ensure accurate documentation and coding while maximizing compliant reimbursement.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-heading font-semibold text-xl mb-3">Billing Specialists</h3>
                  <p className="text-sm text-muted-foreground">
                    Experienced billing professionals who handle claim submission, denial management, follow-up, and payment posting with meticulous attention to detail.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-heading font-semibold text-xl mb-3">Compliance Officers</h3>
                  <p className="text-sm text-muted-foreground">
                    Dedicated compliance experts who stay current with HIPAA, Medicare, and commercial payer regulations to ensure your practice meets all requirements.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-heading font-semibold text-xl mb-3">Account Managers</h3>
                  <p className="text-sm text-muted-foreground">
                    Your primary point of contact who provides regular updates, transparent reporting, strategic guidance, and serves as your advocate.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* What Sets Us Apart */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center order-2 md:order-1">
                <img 
                  src={lineArtTechnology} 
                  alt="Advanced healthcare technology and digital solutions" 
                  className="w-full max-w-md"
                />
              </div>
              <div className="order-1 md:order-2">
                <h3 className="font-heading font-bold text-3xl mb-6 text-foreground">
                  What Sets Us Apart
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <TrendingUp className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Proven Results</h4>
                      <p className="text-sm text-muted-foreground">
                        98% clean claim rate and average 15% revenue increase for new clients within the first six months.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Shield className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">HIPAA Compliance</h4>
                      <p className="text-sm text-muted-foreground">
                        Full HIPAA compliance with secure data handling, encrypted communication, and regular security audits.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Award className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Continuous Training</h4>
                      <p className="text-sm text-muted-foreground">
                        Our team participates in ongoing education programs to stay current with coding updates and payer changes.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Users className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Personalized Service</h4>
                      <p className="text-sm text-muted-foreground">
                        No cookie-cutter approach. We customize our services to match your specialty, workflow, and goals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl mb-4 text-foreground">
            Partner With Us
          </h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help your practice achieve its financial goals.
          </p>
          <Link to="/contact">
            <Button size="lg">Schedule a Consultation</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
