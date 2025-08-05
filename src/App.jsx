import React from 'react';

// Lucide React icons for a modern look
import { CheckCircle, DollarSign, Video, Mail, Phone, MapPin, Star, Sparkles, TrendingUp, Handshake, Instagram } from 'lucide-react';

// Main App Component
function App() {
  // Define service packages
  const packages = [
    {
      name: 'الباقة الأساسية',
      price: '350',
      description: 'حملة إعلانية على مدار أسبوع واحد.',
      features: [
        '4 فيديوهات إعلانية احترافية',
        'نشر على مدار الأسبوع',
        'استهداف الجمهور الأساسي',
        'تقرير أداء مبدئي',
      ],
      duration: 'أسبوع',
    },
    {
      name: 'الباقة المميزة',
      price: '600',
      description: 'حملة إعلانية مكثفة مع تحليل أعمق.',
      features: [
        '8 فيديوهات إعلانية احترافية',
        'نشر يومي مكثف',
        'استهداف جمهور مخصص',
        'تحليل أداء مفصل',
        'استشارة تسويقية',
      ],
      duration: 'أسبوعين',
    },
    {
      name: 'الباقة الذهبية',
      price: '850',
      description: 'حل إعلاني شامل مع دعم مستمر.',
      features: [
        '12 فيديو إعلاني احترافي',
        'نشر يومي مكثف جداً',
        'استهداف دقيق ومتعدد',
        'تحليل أداء شامل وتقارير دورية',
        'دعم فني وتسويقي مستمر',
        'إعادة استهداف الجمهور',
      ],
      duration: '20 يوم',
    },
  ];

  // TikTok video examples (updated with actual links and descriptions)
  const tiktokVideos = [
    {
      id: 'video1',
      thumbnail: 'https://placehold.co/300x500/004d40/ffffff?text=Video+1', // Placeholder thumbnail
      description: 'حملة إعلانية لمحل "عجين" - إبراز جودة المخبوزات.',
      link: 'https://vt.tiktok.com/ZSSu7s7mP/',
    },
    {
      id: 'video2',
      thumbnail: 'https://placehold.co/300x500/004d40/ffffff?text=Video+2', // Placeholder thumbnail
      description: 'إعلان لمقهى روما كافيه - استعراض الأجواء والمشروبات المميزة.',
      link: 'https://vt.tiktok.com/ZSSu7nk6s/',
    },
    {
      id: 'video3',
      thumbnail: 'https://placehold.co/300x500/004d40/ffffff?text=Video+3', // Placeholder thumbnail
      description: 'فيديو تسويق بالمحتوى لمطعم شاورما الشهد - بناء قصة العلامة التجارية.',
      link: 'https://vt.tiktok.com/ZSSu7nque/',
    },
    {
      id: 'video4',
      thumbnail: 'https://placehold.co/300x500/004d40/ffffff?text=Video+4', // Placeholder thumbnail
      description: 'حملة تسويق بالمحتوى لمطعم شاورما الشهد - بناء الولاء للعلامة التجارية.',
      link: 'https://vt.tiktok.com/ZSSu77sdN/',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-right">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-700 to-teal-900 text-white p-6 shadow-lg rounded-b-3xl">
        <div className="container mx-auto flex justify-between items-center flex-col md:flex-row">
          <h1 className="text-4xl font-extrabold mb-2 md:mb-0">
            <Sparkles className="inline-block mr-2" size={32} />
            محمد أبو رميلة
          </h1>
          <nav>
            <ul className="flex space-x-4 space-x-reverse text-lg">
              <li><a href="#home" className="hover:text-teal-200 transition duration-300">الرئيسية</a></li>
              <li><a href="#services" className="hover:text-teal-200 transition duration-300">خدماتنا</a></li>
              <li><a href="#portfolio" className="hover:text-teal-200 transition duration-300">أعمالنا</a></li>
              <li><a href="#contact" className="hover:text-teal-200 transition duration-300">تواصل معنا</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-teal-800 text-white py-20 md:py-32 text-center overflow-hidden rounded-b-3xl shadow-inner">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            اجعل علامتك التجارية تتألق على تيك توك!
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            نحن نساعدك في الوصول إلى جمهور أوسع وبناء حضور قوي من خلال حملات إعلانية إبداعية ومؤثرة.
          </p>
          <a
            href="#services"
            className="bg-white text-teal-800 px-8 py-4 rounded-full text-xl font-bold hover:bg-teal-100 transition duration-300 transform hover:scale-105 shadow-lg"
          >
            اكتشف باقاتنا
            <TrendingUp className="inline-block mr-2" size={24} />
          </a>
        </div>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" fill="none" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            <path d="M0 0h100v100H0z" fill="url(#grid)" />
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="0.5" />
              </pattern>
            </defs>
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-teal-800 mb-12">
            <DollarSign className="inline-block mr-3" size={32} />
            باقات خدماتنا
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-teal-600"
              >
                <h3 className="text-3xl font-bold text-teal-700 mb-4 text-center">{pkg.name}</h3>
                <p className="text-5xl font-extrabold text-center text-gray-900 mb-6">
                  {pkg.price} <span className="text-xl text-gray-600">شيكل / {pkg.duration}</span>
                </p>
                <p className="text-gray-700 text-center mb-6">{pkg.description}</p>
                <ul className="space-y-3 mb-8 text-gray-800">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-lg">
                      <CheckCircle className="text-green-500 ml-3 flex-shrink-0" size={20} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-teal-600 text-white py-3 rounded-xl text-xl font-semibold hover:bg-teal-700 transition duration-300 shadow-md">
                  اطلب الآن
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-teal-800 mb-12">
            <Video className="inline-block mr-3" size={32} />
            أعمالنا (أمثلة من تيك توك)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tiktokVideos.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <img
                  src={video.thumbnail}
                  alt={video.description}
                  className="w-full h-80 object-cover rounded-t-xl"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{video.description}</h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    **ملاحظة:** هذا مجرد مثال. هنا يمكنك وضع وصف تفصيلي للحملة ونتائجها.
                  </p>
                  <a
                    href={video.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline font-medium flex items-center justify-end"
                  >
                    شاهد الفيديو على تيك توك
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link mr-2"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-teal-800 text-white rounded-t-3xl shadow-inner">
        <div className="container mx-auto px-4 text-center">
          <h2 class="text-4xl font-bold mb-12">
            <Handshake className="inline-block mr-3" size={32} />
            تواصل معنا
          </h2>
          <p class="text-xl mb-8 max-w-2xl mx-auto">
            هل أنت مستعد لأخذ حملاتك الإعلانية على تيك توك إلى المستوى التالي؟ تواصل معنا اليوم!
          </p>
          <div class="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-8 md:space-x-reverse">
            <div class="flex items-center text-lg">
              <Mail className="ml-3" size={24} />
              <span>mohammadaburmeleh21@gmail.com</span>
            </div>
            <div class="flex items-center text-lg">
              <Phone className="ml-3" size={24} />
              <span>+972 546040157</span>
            </div>
            <div class="flex items-center text-lg">
              <MapPin className="ml-3" size={24} />
              <span>القدس، فلسطين</span>
            </div>
          </div>
          <p class="mt-10 text-lg">
            تابعني على:
            <br />
            <a href="https://www.tiktok.com/@mohammadaburmeileh?_t=ZS-8ybbOldSYt8&_r=1" target="_blank" rel="noopener noreferrer" className="text-teal-200 hover:underline inline-flex items-center mt-2 mx-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-2"><path d="M12.001 2.002c-5.522 0-9.999 4.477-9.999 9.999s4.477 9.999 9.999 9.999 9.999-4.477 9.999-9.999-4.477-9.999-9.999-9.999zm4.002 8.358c-.027-.37-.037-.74-.037-1.111 0-1.602.82-2.99 2.05-3.81v-1.42c-1.602.66-2.99 1.94-3.81 3.54-.42 1.05-.66 2.19-.66 3.42 0 1.23.24 2.37.66 3.42.82 1.6 2.21 2.88 3.81 3.54v-1.42c-1.23-.82-2.05-2.21-2.05-3.81 0-.37.01-.74.037-1.111zm-4.002 0c-.027-.37-.037-.74-.037-1.111 0-1.602.82-2.99 2.05-3.81v-1.42c-1.602.66-2.99 1.94-3.81 3.54-.42 1.05-.66 2.19-.66 3.42 0 1.23.24 2.37.66 3.42.82 1.6 2.21 2.88 3.81 3.54v-1.42c-1.23-.82-2.05-2.21-2.05-3.81 0-.37.01-.74.037-1.111z"/></svg>
              @mohammadaburmeileh (تيك توك)
            </a>
            <a href="https://www.instagram.com/mohammed_abu_rmeleh?igsh=Zm01c3BiZWJ3cTdp&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-teal-200 hover:underline inline-flex items-center mt-2 mx-2">
              <Instagram className="ml-2" size={24} />
              @mohammed_abu_rmeleh (إنستغرام)
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm rounded-t-3xl">
        <div className="container mx-auto px-4">
          <p>&copy; 2025 محمد أبو رميلة. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
