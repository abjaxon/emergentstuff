import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Mail, 
  Phone, 
  Star, 
  TrendingUp, 
  Users, 
  Target, 
  Clock,
  Award,
  ArrowRight,
  CheckCircle,
  Football
} from 'lucide-react';
import { mockArticles, mockBettingTips, mockStats, mockTestimonials } from '../data/mock';

const NewsletterLanding = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    frequency: '',
    interests: [],
    smsNotifications: false
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', formData);
    alert('Asante! Umejisajili kwa mafanikio kwenye newsletter ya SportsLeo!');
  };

  const interests = [
    'Mpira wa Miguu wa Ndani',
    'Premier League',
    'La Liga', 
    'Champions League',
    'Ubashiri wa Michezo',
    'Basketball',
    'Tennis'
  ];

  return (
    <div className="min-h-screen bg-[#FAFFEE]">
      {/* Header */}
      <header className="network-header">
        <div className="nav-wrapper">
          <div className="network-logo">
            <img 
              src="https://customer-assets.emergentagent.com/job_leo-newsletter/artifacts/1unqnfeh_SL%201.png" 
              alt="SportsLeo" 
              className="h-8 w-auto"
            />
          </div>
          <nav className="network-nav">
            <a href="#newsletter" className="network-nav-link">Newsletter</a>
            <a href="#articles" className="network-nav-link">Makala</a>
            <a href="#tips" className="network-nav-link">Ubashiri</a>
            <a href="https://sportsleo.co.tz" className="network-nav-link">Tovuti Kuu</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1473976345543-9ffc928e648d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw0fHxmb290YmFsbCUyMHNvY2NlcnxlbnwwfHx8fDE3NTQzMzk2MDF8MA&ixlib=rb-4.1.0&q=85"
            alt="Football Stadium"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-[#FAFFEE] bg-opacity-80"></div>
        </div>
        
        <div className="container relative z-10 text-center space-y-8">
          <div className="space-y-4">
            <h1 className="display-large text-[#004534]">
              Jiunge na Newsletter ya SportsLeo
            </h1>
            <p className="body-large text-[#0C6951] max-w-2xl mx-auto">
              Pata habari za haraka za michezo, uchambuzi wa kina, na mapendekezo ya ubashiri 
              yaliyosahihi kutoka kwa wataalamu wa michezo wa Tanzania.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Card className="network-card text-center">
              <CardContent className="pt-6">
                <Users className="h-8 w-8 mx-auto mb-2 text-[#004534]" />
                <div className="heading-3 text-[#004534]">{mockStats.subscribers}</div>
                <div className="body-small text-[#807979]">Wasomaji</div>
              </CardContent>
            </Card>
            <Card className="network-card text-center">
              <CardContent className="pt-6">
                <Target className="h-8 w-8 mx-auto mb-2 text-[#004534]" />
                <div className="heading-3 text-[#004534]">{mockStats.accuracy}</div>
                <div className="body-small text-[#807979]">Usahihi</div>
              </CardContent>
            </Card>
            <Card className="network-card text-center">
              <CardContent className="pt-6">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-[#004534]" />
                <div className="heading-3 text-[#004534]">{mockStats.dailyTips}</div>
                <div className="body-small text-[#807979]">Tips za Kila Siku</div>
              </CardContent>
            </Card>
            <Card className="network-card text-center">
              <CardContent className="pt-6">
                <Award className="h-8 w-8 mx-auto mb-2 text-[#004534]" />
                <div className="heading-3 text-[#004534]">{mockStats.yearsExperience}</div>
                <div className="body-small text-[#807979]">Miaka ya Ujuzi</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Signup Form */}
      <section id="newsletter" className="py-16 px-4 bg-[#FAFAFF]">
        <div className="container max-w-2xl mx-auto">
          <Card className="network-card">
            <CardHeader className="text-center">
              <CardTitle className="heading-2 text-[#004534]">
                Jisajili Sasa na Upate Habari za Haraka
              </CardTitle>
              <p className="body-medium text-[#0C6951]">
                Chagua jinsi unavyotaka kupokea habari na tips za ubashiri
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#004534]">
                      <Mail className="inline h-4 w-4 mr-2" />
                      Barua Pepe *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="mfano@email.com"
                      required
                      className="border-[#CACAFC]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#004534]">
                      <Phone className="inline h-4 w-4 mr-2" />
                      Nambari ya Simu (Hiari)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+255 xxx xxx xxx"
                      className="border-[#CACAFC]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#004534]">
                    <Clock className="inline h-4 w-4 mr-2" />
                    Mzunguko wa Kupokea Habari
                  </Label>
                  <Select value={formData.frequency} onValueChange={(value) => handleInputChange('frequency', value)}>
                    <SelectTrigger className="border-[#CACAFC]">
                      <SelectValue placeholder="Chagua mzunguko" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Kila Siku</SelectItem>
                      <SelectItem value="weekly">Kila Wiki</SelectItem>
                      <SelectItem value="bi-weekly">Kila Wiki 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label className="text-[#004534]">
                    <Football className="inline h-4 w-4 mr-2" />
                    Vipengele vya Kuvutia
                  </Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {interests.map((interest) => (
                      <div key={interest} className="flex items-center space-x-2">
                        <Checkbox
                          id={interest}
                          checked={formData.interests.includes(interest)}
                          onCheckedChange={() => handleInterestToggle(interest)}
                        />
                        <Label
                          htmlFor={interest}
                          className="text-sm text-[#0C6951] cursor-pointer"
                        >
                          {interest}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sms"
                    checked={formData.smsNotifications}
                    onCheckedChange={(checked) => handleInputChange('smsNotifications', checked)}
                  />
                  <Label htmlFor="sms" className="text-[#0C6951]">
                    Nataka kupokea arifa za SMS kwa tips za haraka za ubashiri
                  </Label>
                </div>

                <Button type="submit" className="btn-primary w-full">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Jisajili Sasa
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Betting Tips Preview */}
      <section id="tips" className="py-16 px-4">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading-1 text-[#004534] mb-4">
              Mapendekezo ya Ubashiri ya Leo
            </h2>
            <p className="body-large text-[#0C6951]">
              Mapendekezo yaliyochambuliwa na wataalamu wetu wa michezo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {mockBettingTips.map((tip) => (
              <Card key={tip.id} className="network-card">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="heading-3 text-[#004534]">{tip.match}</h3>
                      <Badge variant="secondary" className="bg-[#D3FF62] text-[#004534]">
                        {tip.confidence}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <p className="body-medium font-semibold text-[#0C6951]">
                        Pendekezo: {tip.tip}
                      </p>
                      <p className="body-small text-[#807979]">
                        Odds: {tip.odds}
                      </p>
                      <p className="body-small text-[#0C6951]">
                        {tip.analysis}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section id="articles" className="py-16 px-4 bg-[#EDEDFE]">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading-1 text-[#004534] mb-4">
              Makala za Hivi Karibuni
            </h2>
            <p className="body-large text-[#0C6951]">
              Habari za haraka za michezo kutoka kwa timu yetu ya waandishi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockArticles.map((article) => (
              <Card key={article.id} className="network-card group cursor-pointer">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <Badge variant="outline" className="text-[#004534] border-[#CACAFC]">
                        {article.category}
                      </Badge>
                      <span className="body-small text-[#807979]">
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="heading-3 text-[#004534] group-hover:text-[#0C6951] transition-colors">
                      {article.title}
                    </h3>
                    <p className="body-small text-[#0C6951]">
                      {article.summary}
                    </p>
                    <div className="flex justify-between items-center pt-2">
                      <span className="body-small text-[#807979]">
                        {article.publishedAt}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#004534] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading-1 text-[#004534] mb-4">
              Maoni ya Wasomaji Wetu
            </h2>
            <p className="body-large text-[#0C6951]">
              Ona kile wanachosema wasomaji wetu kuhusu newsletter yetu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {mockTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="network-card">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-[#D3FF62] text-[#D3FF62]" />
                      ))}
                    </div>
                    <p className="body-medium text-[#0C6951] text-center italic">
                      "{testimonial.content}"
                    </p>
                    <div className="text-center">
                      <p className="body-medium font-semibold text-[#004534]">
                        {testimonial.name}
                      </p>
                      <p className="body-small text-[#807979]">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-[#004534] text-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_leo-newsletter/artifacts/vn1uwelh_Bongo%20%28250%20x%20250%20px%29%20%28250%20x%20250%20px%29%20%28350%20x%20100%20px%29.png" 
                alt="SportsLeo" 
                className="h-12 w-auto"
              />
              <p className="body-small text-gray-300">
                Tovuti kuu ya habari za michezo Tanzania
              </p>
            </div>
            <div>
              <h4 className="heading-3 mb-4">Viungo Muhimu</h4>
              <div className="space-y-2">
                <a href="https://sportsleo.co.tz" className="body-small text-gray-300 hover:text-white block">
                  Tovuti Kuu
                </a>
                <a href="#articles" className="body-small text-gray-300 hover:text-white block">
                  Makala
                </a>
                <a href="#tips" className="body-small text-gray-300 hover:text-white block">
                  Ubashiri
                </a>
              </div>
            </div>
            <div>
              <h4 className="heading-3 mb-4">Michezo</h4>
              <div className="space-y-2">
                <span className="body-small text-gray-300 block">Mpira wa Miguu</span>
                <span className="body-small text-gray-300 block">Basketball</span>
                <span className="body-small text-gray-300 block">Tennis</span>
              </div>
            </div>
            <div>
              <h4 className="heading-3 mb-4">Mawasiliano</h4>
              <div className="space-y-2">
                <p className="body-small text-gray-300">
                  Email: info@sportsleo.co.tz
                </p>
                <p className="body-small text-gray-300">
                  Simu: +255 xxx xxx xxx
                </p>
              </div>
            </div>
          </div>
          <Separator className="my-8 bg-gray-600" />
          <div className="text-center">
            <p className="body-small text-gray-300">
              © 2025 SportsLeo. Haki zote zimehifadhiwa.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NewsletterLanding;