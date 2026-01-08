import { Button } from "@/components/ui/button";
import { Zap, ArrowLeft, CheckCircle2, Lightbulb, Thermometer } from "lucide-react";
import { Link } from "wouter";

/**
 * Design Philosophy: Futurism & Tech Minimalism
 * - Professional smart devices showcase page
 * - Detailed product information
 * - Home automation focus
 */

export default function SmartDevices() {
  const devices = [
    {
      id: 1,
      name: "مصابيح ذكية ملونة",
      price: "من 37,500 ل.س",
      description: "مصابيح ذكية بملايين الألوان مع تحكم ذكي",
      features: [
        "16 مليون لون",
        "تحكم عن بعد",
        "جدولة زمنية",
        "توفير الطاقة",
        "متوافقة مع جميع الأنظمة"
      ],
      image: "/images/smart-home-system.png"
    },
    {
      id: 2,
      name: "ترموستات ذكي",
      price: "من 200,000 ل.س",
      description: "تحكم ذكي بدرجة الحرارة والتهوية",
      features: [
        "تحكم ذكي بالحرارة",
        "توفير الطاقة التلقائي",
        "جدولة مرنة",
        "تطبيق محمول",
        "توافق مع الأنظمة الذكية"
      ],
      image: "/images/smart-home-system.png"
    },
    {
      id: 3,
      name: "مفاتيح ذكية",
      price: "من 50,000 ل.س",
      description: "مفاتيح ذكية للتحكم بالإضاءة والأجهزة",
      features: [
        "تحكم ذكي",
        "تصميم حديث",
        "سهولة التركيب",
        "توافق كامل",
        "موثوقية عالية"
      ],
      image: "/images/smart-home-system.png"
    },
    {
      id: 4,
      name: "قابس ذكي",
      price: "من 25,000 ل.س",
      description: "قابس ذكي للتحكم بأي جهاز كهربائي",
      features: [
        "تحكم عن بعد",
        "قياس الاستهلاك",
        "توفير الطاقة",
        "آمن وموثوق",
        "سهل الاستخدام"
      ],
      image: "/images/smart-home-system.png"
    },
    {
      id: 5,
      name: "جهاز التحكم المركزي",
      price: "من 500,000 ل.س",
      description: "جهاز تحكم مركزي ذكي لجميع الأجهزة",
      features: [
        "تحكم مركزي",
        "شاشة لمسية",
        "دعم جميع الأجهزة",
        "أتمتة ذكية",
        "تطبيق محمول متقدم"
      ],
      image: "/images/control-interface.png"
    },
    {
      id: 6,
      name: "مستشعر الحركة الذكي",
      price: "من 62,500 ل.س",
      description: "مستشعر حركة ذكي لتشغيل الإضاءة تلقائياً",
      features: [
        "كشف حركة دقيق",
        "تشغيل تلقائي",
        "توفير الطاقة",
        "نطاق واسع",
        "سهل التركيب"
      ],
      image: "/images/smart-home-system.png"
    }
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
            <Zap className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">أجهزة السمارت</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            أجهزة ذكية متقدمة لتحويل منزلك إلى منزل ذكي. تحكم كامل بالإضاءة والحرارة والأجهزة الكهربائية من تطبيق واحد.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {devices.map((device) => (
              <div key={device.id} className="group bg-background border border-border rounded-lg overflow-hidden hover:shadow-lg hover:border-primary transition-all duration-300">
                <div className="relative h-48 overflow-hidden bg-card">
                  <img 
                    src={device.image} 
                    alt={device.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{device.name}</h3>
                  <p className="text-primary font-semibold text-base mb-3">{device.price}</p>
                  <p className="text-muted-foreground text-sm mb-4">{device.description}</p>
                  
                  <div className="mb-4">
                    <ul className="space-y-1">
                      {device.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="w-3 h-3 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full" size="sm">اطلب الآن</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Devices */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">لماذا تختار أجهزتنا الذكية؟</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">توفير الطاقة</h3>
              <p className="text-muted-foreground">توفير كبير في استهلاك الكهرباء والطاقة</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Thermometer className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">راحة عالية</h3>
              <p className="text-muted-foreground">تحكم ذكي وتلقائي بجميع الأجهزة</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">سهولة التحكم</h3>
              <p className="text-muted-foreground">تطبيق بسيط وسهل الاستخدام</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">حول منزلك إلى منزل ذكي</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            اتصل بنا اليوم واحصل على استشارة مجانية من خبرائنا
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
