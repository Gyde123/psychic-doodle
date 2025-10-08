import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  FileText,
  DollarSign,
  TrendingUp,
  Shield,
  CheckCircle,
  Users,
  FileCheck,
  Clock,
} from "lucide-react";
import lineArtBilling from "@/assets/line-art-billing.png";
import lineArtCoding from "@/assets/line-art-coding.png";

const Services = () => {
  const services = [
    {
      icon: DollarSign,
      title: "Medical Billing",
      description: "Complete billing services from claim creation to payment posting",
      features: [
        "Electronic claim submission",
        "Denial management and appeals",
        "Payment posting and reconciliation",
        "Patient billing and collections",
        "Insurance verification",
      ],
    },
    {
      icon: FileText,
      title: "Medical Coding",
      description: "Certified coding experts ensure accurate documentation",
      features: [
        "ICD-10, CPT, and HCPCS coding",
        "Chart review and documentation",
        "Coding audits and compliance",
        "E/M level optimization",
        "Specialty-specific coding",
      ],
    },
    {
      icon: TrendingUp,
      title: "Revenue Cycle Management",
      description: "End-to-end management of your practice's financial operations",
      features: [
        "Patient registration and scheduling",
        "Eligibility verification",
        "Prior authorization management",
        "Claims processing and tracking",
        "A/R follow-up and analysis",
      ],
    },
    {
      icon: Shield,
      title: "Credentialing & Enrollment",
      description: "Streamlined provider credentialing with insurance networks",
      features: [
        "Initial credentialing applications",
        "Re-credentialing management",
        "CAQH profile maintenance",
        "Insurance contract negotiation",
        "Network participation tracking",
      ],
    },
    {
      icon: FileCheck,
      title: "Practice Management",
      description: "Operational support to improve practice efficiency",
      features: [
        "Workflow optimization",
        "Staff training and support",
        "EHR implementation assistance",
        "Financial reporting and analytics",
        "Compliance monitoring",
      ],
    },
    {
      icon: Users,
      title: "Patient Services",
      description: "Enhanced patient experience and payment collection",
      features: [
        "Patient statement generation",
        "Payment plan setup",
        "Patient portal support",
        "Cost estimates and transparency",
        "Insurance education",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header Section */}
      <section className="bg-accent py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
            <div>
              <h1 className="font-heading font-bold text-5xl mb-6 text-foreground">
                Our Services
              </h1>
              <p className="text-xl text-foreground/80">
                Comprehensive revenue cycle solutions tailored to your practice's needs. We handle the complexities of medical billing so you can focus on patient care.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src={lineArtBilling} 
                alt="Medical billing and revenue cycle management services" 
                className="w-full max-w-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index}>
                  <CardHeader>
                    <Icon className="w-12 h-12 text-secondary mb-4" />
                    <CardTitle className="font-heading text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Process Section */}
          <div className="bg-muted p-8 rounded-lg mb-16">
            <h2 className="font-heading font-bold text-3xl mb-8 text-center text-foreground">
              Our Process
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-heading font-bold text-2xl">
                  1
                </div>
                <h3 className="font-semibold mb-2">Assessment</h3>
                <p className="text-sm text-muted-foreground">
                  We analyze your current processes and identify opportunities for revenue optimization
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-heading font-bold text-2xl">
                  2
                </div>
                <h3 className="font-semibold mb-2">Implementation</h3>
                <p className="text-sm text-muted-foreground">
                  Seamless transition with dedicated onboarding and minimal disruption to your practice
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-heading font-bold text-2xl">
                  3
                </div>
                <h3 className="font-semibold mb-2">Optimization</h3>
                <p className="text-sm text-muted-foreground">
                  Continuous monitoring and data-driven improvement of key performance metrics
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-heading font-bold text-2xl">
                  4
                </div>
                <h3 className="font-semibold mb-2">Support</h3>
                <p className="text-sm text-muted-foreground">
                  Ongoing assistance, detailed reporting, and proactive communication
                </p>
              </div>
            </div>
          </div>

          {/* Why Choose Our Services */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl mb-6 text-foreground">
                Why Choose Our Services?
              </h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Industry Expertise</h3>
                    <p className="text-sm text-muted-foreground">
                      Over 15 years of experience serving practices across multiple specialties with proven results.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Advanced Technology</h3>
                    <p className="text-sm text-muted-foreground">
                      State-of-the-art billing software integrated with major EHR systems for seamless workflow.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Certified Professionals</h3>
                    <p className="text-sm text-muted-foreground">
                      Team of certified coders, billing specialists, and compliance experts dedicated to your success.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Transparent Pricing</h3>
                    <p className="text-sm text-muted-foreground">
                      Clear, competitive pricing with no hidden fees. You only pay for services that add value.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <img 
                src={lineArtCoding} 
                alt="Professional medical coding and billing expertise" 
                className="w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl mb-4 text-foreground">
            Ready to Optimize Your Revenue Cycle?
          </h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Schedule a consultation to discuss how our services can benefit your practice.
          </p>
          <Link to="/contact">
            <Button size="lg">Get Started Today</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
