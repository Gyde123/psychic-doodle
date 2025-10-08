import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, DollarSign, Clock, Shield, TrendingUp } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-medical.jpg";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-accent py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading font-bold text-5xl mb-6 text-foreground">
                Maximize Your Practice Revenue
              </h1>
              <p className="text-xl text-foreground/80 mb-8">
                Expert medical billing and revenue cycle management that increases collections and reduces administrative burden.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg">Schedule Consultation</Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline">View Services</Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="Professional medical billing services"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-heading font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">First Pass Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Providers Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-4xl mb-4 text-foreground">
              Comprehensive Revenue Cycle Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              End-to-end services designed to optimize your practice's financial performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <DollarSign className="w-12 h-12 text-secondary mb-4" />
                <h3 className="font-heading font-semibold text-xl mb-3">Medical Billing</h3>
                <p className="text-sm text-muted-foreground">
                  Accurate claim submission and follow-up to maximize reimbursements.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <CheckCircle className="w-12 h-12 text-secondary mb-4" />
                <h3 className="font-heading font-semibold text-xl mb-3">Medical Coding</h3>
                <p className="text-sm text-muted-foreground">
                  Certified coders ensure proper documentation and compliance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <TrendingUp className="w-12 h-12 text-secondary mb-4" />
                <h3 className="font-heading font-semibold text-xl mb-3">RCM Services</h3>
                <p className="text-sm text-muted-foreground">
                  Complete revenue cycle oversight from patient registration to payment.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <Shield className="w-12 h-12 text-secondary mb-4" />
                <h3 className="font-heading font-semibold text-xl mb-3">Credentialing</h3>
                <p className="text-sm text-muted-foreground">
                  Streamlined provider enrollment with insurance networks.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg">Explore All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-4xl mb-6 text-foreground">
                Why Healthcare Providers Choose Us
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Clock className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Faster Payments</h3>
                    <p className="text-muted-foreground">
                      Reduce your average collection time with our efficient billing processes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <DollarSign className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Higher Revenue</h3>
                    <p className="text-muted-foreground">
                      Capture more revenue with accurate coding and reduced claim denials.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Shield className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Full Compliance</h3>
                    <p className="text-muted-foreground">
                      Stay compliant with constantly changing regulations and payer requirements.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <TrendingUp className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Transparent Reporting</h3>
                    <p className="text-muted-foreground">
                      Real-time access to financial metrics and performance analytics.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-accent p-8 rounded-lg">
              <h3 className="font-heading font-bold text-2xl mb-4 text-foreground">
                Ready to Improve Your Revenue Cycle?
              </h3>
              <p className="text-foreground/80 mb-6">
                Let us show you how our services can increase your practice's profitability.
              </p>
              <Link to="/contact">
                <Button size="lg" className="w-full">Request Free Analysis</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-4xl mb-4 text-foreground">
              Latest Industry Insights
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay informed with expert articles on medical billing, coding, and revenue cycle management.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-heading font-semibold text-xl mb-3">5 Proven Strategies to Reduce Claim Denials</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Learn how to minimize claim denials and maximize your practice's revenue with these evidence-based strategies.
                </p>
                <Link to="/blog/reducing-claim-denials">
                  <Button variant="outline" size="sm">Read More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-heading font-semibold text-xl mb-3">Medical Coding Best Practices for 2025</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Stay compliant and maximize reimbursements with the latest medical coding guidelines and best practices.
                </p>
                <Link to="/blog/medical-coding-best-practices">
                  <Button variant="outline" size="sm">Read More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-heading font-semibold text-xl mb-3">Revenue Cycle Management: A Complete Guide</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Optimize every stage of your revenue cycle from patient registration to final payment collection.
                </p>
                <Link to="/blog/revenue-cycle-optimization">
                  <Button variant="outline" size="sm">Read More</Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link to="/blog">
              <Button size="lg">View All Articles</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
