import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, MapPin, Users, Calendar, Award } from "lucide-react";
import { Link } from "wouter";

/**
 * Design Philosophy: Futurism & Tech Minimalism
 * - Portfolio showcase page for completed projects
 * - Professional project presentation
 * - Client testimonials and project details
 */

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "نظام أمان متكامل - فيلا فاخرة بدمشق",
      client: "عائلة سوريّة",
      location: "دمشق، سوريا",
      date: "2025",
      description: "تركيب نظام أمان شامل يشمل 8 كاميرات 4K، نظام إنذار ذكي، وتحكم مركزي",
      image: "/images/security-cameras.png",
      services: ["كاميرات مراقبة", "نظام إنذار", "تحكم ذكي"],
      testimonial: "خدمة احترافية وجودة عالية جداً",
      budget: "2,500,000 ل.س"
    },
    {
      id: 2,
      title: "نظام صوتي متقدم - قاعة حفلات",
      client: "قاعة الفرح",
      location: "حماه، سوريا",
      date: "2025",
      description: "تركيب نظام صوت محيطي 7.1 مع تقنية Dolby Atmos وتحكم ذكي",
      image: "/images/sound-system.png",
      services: ["نظام صوتي", "تحكم ذكي", "تركيب احترافي"],
      testimonial: "جودة الصوت ممتازة والفريق احترافي جداً",
      budget: "1,800,000 ل.س"
    },
    {
      id: 3,
      title: "منزل ذكي متكامل - عمارة سكنية",
      client: "عمارة الحياة الذكية",
      location: "حماه، سوريا",
      date: "2024",
      description: "تحويل عمارة سكنية كاملة إلى منزل ذكي مع أنظمة تحكم متقدمة",
      image: "/images/smart-home-system.png",
      services: ["أجهزة ذكية", "تحكم مركزي", "أتمتة المنزل"],
      testimonial: "استثمار رائع وتوفير كبير في الطاقة",
      budget: "3,200,000 ل.س"
    },
    {
      id: 4,
      title: "نظام مراقبة - محل تجاري",
      client: "محل الإلكترونيات",
      location: "حماه، سوريا",
      date: "2024",
      description: "تركيب 6 كاميرات 2K مع نظام تسجيل سحابي آمن",
      image: "/images/security-cameras.png",
      services: ["كاميرات مراقبة", "تسجيل سحابي", "تنبيهات فورية"],
      testimonial: "الحل الأمثل لحماية المتجر",
      budget: "800,000 ل.س"
    },
    {
      id: 5,
      title: "نظام إنذار متقدم - مصنع",
      client: "مصنع الإنتاج",
      location: "حماه، سوريا",
      date: "2024",
      description: "نظام إنذار شامل مع مستشعرات دخان وغاز ومراقبة 24/7",
      image: "/images/control-interface.png",
      services: ["نظام إنذار", "مستشعرات", "مراقبة مستمرة"],
      testimonial: "أمان عالي وموثوقية كاملة",
      budget: "1,200,000 ل.س"
    },
    {
      id: 6,
      title: "تحديث نظام أمان - مكتب حكومي",
      client: "مكتب حكومي",
      location: "حماه، سوريا",
      date: "2023",
      description: "تحديث شامل لنظام الأمان مع تقنيات حديثة",
      image: "/images/security-cameras.png",
      services: ["كاميرات", "نظام إنذار", "تحكم مركزي"],
      testimonial: "خدمة احترافية وسريعة",
      budget: "1,500,000 ل.س"
    }
  ];

  const stats = [
    { label: "مشروع منجز", value: "6+", icon: Award },
    { label: "عميل راضي", value: "100%", icon: Users },
    { label: "سنوات الخبرة", value: "5+", icon: Calendar },
    { label: "المشاريع المستمرة", value: "12+", icon: CheckCircle2 }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img src="/images/logo.png" alt="Aman Tech" className="h-10 w-10" />
              <span className="text-xl font-bold text-primary">Aman Tech</span>
            </a>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/">
              <a className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
                <ArrowLeft className="w-4 h-4" />
                العودة للرئيسية
              </a>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16 md:py-24">
        <div className="container">
          <div className="flex items-center gap-4 mb-6">
            <Award className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">المشاريع المنجزة</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            مجموعة من المشاريع الناجحة التي أنجزتها Aman Tech لعملائنا الكرام. كل مشروع يعكس التزامنا بالجودة والاحترافية.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-card/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center">
                  <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group bg-background border border-border rounded-lg overflow-hidden hover:shadow-lg hover:border-primary transition-all duration-300">
                <div className="relative h-48 overflow-hidden bg-card">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                  <div className="mb-4">
                    <div className="text-xs font-semibold text-primary mb-2">الخدمات:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.services.map((service, idx) => (
                        <span key={idx} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-card/50 p-3 rounded mb-4">
                    <div className="text-xs text-muted-foreground mb-1">تقييم العميل:</div>
                    <p className="text-sm italic">"{project.testimonial}"</p>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-primary font-semibold">{project.budget}</span>
                    <span className="text-xs text-muted-foreground">{project.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">لماذا تختار Aman Tech؟</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">جودة عالية</h3>
              <p className="text-muted-foreground">نستخدم أفضل التقنيات والمعدات في كل مشروع</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">فريق احترافي</h3>
              <p className="text-muted-foreground">فريق متخصص وذو خبرة عالية في المجال</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">ضمان كامل</h3>
              <p className="text-muted-foreground">ضمان شامل على جميع المنتجات والخدمات</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">هل تريد مشروعاً مشابهاً؟</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            تواصل معنا اليوم واحصل على استشارة مجانية من خبرائنا
          </p>
          <Button size="lg" variant="secondary">
            اطلب استشارة مجانية
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container py-12">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Aman Tech. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
