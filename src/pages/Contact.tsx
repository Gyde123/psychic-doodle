import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practice: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Message Sent Successfully! ✓",
          description: data.message || "We'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", phone: "", practice: "", message: "" });
      } else {
        toast({
          title: "Error Sending Message",
          description: data.error || "Please try again or contact us directly.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: "Network Error",
        description: "Please check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header Section */}
      <section className="bg-accent py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading font-bold text-5xl mb-6 text-foreground">
              Contact Us
            </h1>
            <p className="text-xl text-foreground/80">
              Ready to improve your practice's revenue cycle? Get in touch with our team.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-heading text-xl">Get In Touch</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1">Phone</div>
                      <a
                        href="tel:+18881234567"
                        className="text-sm text-muted-foreground hover:text-primary"
                      >
                        (888) 123-4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1">Email</div>
                      <a
                        href="mailto:info@physicianrevenuegroup.com"
                        className="text-sm text-muted-foreground hover:text-primary break-all"
                      >
                        info@physicianrevenuegroup.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1">Location</div>
                      <p className="text-sm text-muted-foreground">
                        United States
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1">Business Hours</div>
                      <p className="text-sm text-muted-foreground">
                        Monday - Friday: 8AM - 6PM EST
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Saturday: 9AM - 2PM EST
                      </p>
                      <p className="text-sm text-muted-foreground">
                        24/7 Emergency Support Available
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-accent border-accent">
                <CardContent className="pt-6">
                  <h3 className="font-heading font-semibold text-lg mb-3">
                    Schedule a Free Consultation
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Book a free 30-minute consultation with our revenue cycle experts to discuss your practice's needs and how we can help improve your financial performance.
                  </p>
                  <Button className="w-full">Book Appointment</Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-heading font-semibold text-lg mb-3">
                    Request a Free Analysis
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Get a complimentary analysis of your current revenue cycle performance:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2 mb-4">
                    <li>• Claims denial rate assessment</li>
                    <li>• Collection rate evaluation</li>
                    <li>• A/R aging analysis</li>
                    <li>• Revenue optimization opportunities</li>
                  </ul>
                  <Button variant="outline" className="w-full">Request Analysis</Button>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-heading text-2xl">Send Us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Dr. John Smith"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="practice">Practice Name</Label>
                        <Input
                          id="practice"
                          name="practice"
                          value={formData.practice}
                          onChange={handleChange}
                          placeholder="Your Medical Practice"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Tell us about your practice and how we can help..."
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
