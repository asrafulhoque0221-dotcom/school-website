/* ============================================
   STANDARD SCHOOL WEBSITE - Main JavaScript
   Author: Professional Web Designer
   Version: 1.0
   ============================================ */

// ===== PRELOADER =====
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);
});

// ===== LANGUAGE TRANSLATION =====
const translations = {
    en: {
        // Navbar
        'nav-home': 'Home',
        'nav-about': 'About Us',
        'nav-academics': 'Academics',
        'nav-notice': 'Notice',
        'nav-teachers': 'Teachers',
        'nav-gallery': 'Gallery',
        'nav-contact': 'Contact Us',
        'admission-btn': 'Admission Open',

        // Hero
        'hero-subtitle': 'Welcome to',
        'hero-title': 'Shaping Future Leaders Through Quality Education',
        'hero-typed-1': 'Excellence in Education',
        'hero-typed-2': 'Building Character',
        'hero-typed-3': 'Creating Leaders',
        'hero-desc': 'Providing a nurturing environment where students thrive academically, socially, and emotionally since 1995.',
        'hero-btn-1': 'Explore More',
        'hero-btn-2': 'Contact Us',

        // Welcome
        'welcome-title': 'Welcome to Our School',
        'welcome-desc': 'We are dedicated to providing an exceptional educational experience that prepares students for a successful future.',
        'welcome-feature-1': '25+ Years of Educational Excellence',
        'welcome-feature-2': 'Experienced and Dedicated Teachers',
        'welcome-feature-3': 'State-of-the-Art Facilities',
        'welcome-feature-4': 'Holistic Development Approach',

        // Counters
        'counter-students': 'Students',
        'counter-teachers': 'Teachers',
        'counter-awards': 'Awards',
        'counter-years': 'Years of Excellence',

        // About Preview
        'about-preview-title': 'Why Our School?',
        'about-card-1': 'Academic Excellence',
        'about-card-1-desc': 'Comprehensive curriculum focused on academic rigor and intellectual growth.',
        'about-card-2': 'Modern Facilities',
        'about-card-2-desc': 'Well-equipped labs, library, sports grounds, and smart classrooms.',
        'about-card-3': 'Expert Faculty',
        'about-card-3-desc': 'Highly qualified teachers dedicated to student success.',
        'about-card-4': 'Character Building',
        'about-card-4-desc': 'Focus on moral values, discipline, and personality development.',

        // Notices
        'notices-title': 'Latest Notices',
        'notice-1': 'Annual Sports Day - December 15th',
        'notice-1-desc': 'Get ready for the most anticipated event of the year!',
        'notice-2': 'Parent-Teacher Meeting Schedule',
        'notice-2-desc': 'PTM scheduled for next month. Check your child\'s progress.',
        'notice-3': 'Winter Vacation Notice',
        'notice-3-desc': 'School will remain closed from December 25th to January 5th.',
        'view-all-notices': 'View All Notices',

        // Teachers
        'teachers-title': 'Our Expert Teachers',
        'teacher-1': 'Dr. Sarah Johnson',
        'teacher-2': 'Prof. Michael Chen',
        'teacher-3': 'Mrs. Emily Williams',

        // Gallery
        'gallery-title': 'Our Gallery',
        'gallery-view-more': 'View Full Gallery',

        // Testimonials
        'testimonials-title': 'What Parents Say',
        'testimonial-1': 'This school has transformed my child\'s life. The teachers are amazing and the environment is nurturing.',
        'testimonial-1-author': 'John Doe',
        'testimonial-1-pos': 'Parent of Class 5 Student',
        'testimonial-2': 'Excellent academic programs and wonderful extracurricular activities. Highly recommended!',
        'testimonial-2-author': 'Jane Smith',
        'testimonial-2-pos': 'Parent of Class 8 Student',
        'testimonial-3': 'The holistic development approach of this school is truly commendable. My children love going to school!',
        'testimonial-3-author': 'Robert Wilson',
        'testimonial-3-pos': 'Parent of Class 3 Student',

        // Contact Preview
        'contact-preview-title': 'Get In Touch',
        'contact-address': '123 Education Lane, Academic City, AC 12345',
        'contact-phone': '+1 (555) 123-4567',
        'contact-email': 'info@schoolexample.com',

        // Footer
        'footer-desc': 'Providing quality education and nurturing young minds for a brighter future.',
        'footer-quick-links': 'Quick Links',
        'footer-contact': 'Contact Info',
        'footer-newsletter': 'Newsletter',
        'footer-newsletter-desc': 'Subscribe to get the latest updates from our school.',
        'footer-subscribe': 'Subscribe',
        'footer-rights': '© 2026 Standard School. All rights reserved.',

        // About Page
        'about-title': 'About Us',
        'about-breadcrumb': 'Home / About Us',
        'about-intro': 'For over 25 years, our institution has been a beacon of academic excellence, nurturing young minds and shaping future leaders.',
        'mission-title': 'Our Mission',
        'mission-desc': 'To provide a comprehensive and inclusive education that fosters academic excellence, critical thinking, and character development.',
        'vision-title': 'Our Vision',
        'vision-desc': 'To be a leading educational institution that produces globally competent, socially responsible, and ethically grounded individuals.',
        'history-title': 'Our History',
        'history-1': 'School Founded',
        'history-1-desc': 'Our school was established with just 50 students and 5 teachers.',
        'history-2': 'First Batch Graduates',
        'history-2-desc': 'Our first batch of students graduated with outstanding results.',
        'history-3': 'New Campus Inaugurated',
        'history-3-desc': 'We moved to our state-of-the-art campus with modern facilities.',
        'history-4': '25 Years of Excellence',
        'history-4-desc': 'Celebrating 25 years of educational excellence and innovation.',
        'principal-title': 'Principal\'s Message',
        'principal-desc': 'Welcome to our school! At our institution, we believe in nurturing every student\'s potential. Our dedicated faculty, comprehensive curriculum, and supportive environment create the perfect foundation for academic and personal growth. Together, we build not just successful students, but responsible global citizens.',
        'principal-name': 'Dr. James Anderson',
        'principal-pos': 'Principal',
        'why-choose-title': 'Why Choose Us',
        'why-1': 'Experienced Faculty',
        'why-1-desc': 'Our teachers are highly qualified with years of experience.',
        'why-2': 'Modern Infrastructure',
        'why-2-desc': 'Smart classrooms, labs, and sports facilities.',
        'why-3': 'Holistic Education',
        'why-3-desc': 'Focus on academics, sports, arts, and character.',
        'why-4': 'Global Perspective',
        'why-4-desc': 'International curriculum and exchange programs.',

        // Academics Page
        'academics-title': 'Academics',
        'academics-breadcrumb': 'Home / Academics',
        'tab-syllabus': 'Syllabus',
        'tab-books': 'Book List',
        'tab-exam': 'Exam Schedule',
        'tab-admission': 'Admission',
        'tab-routine': 'Class Routine',
        'download': 'Download',

        // Notice Page
        'notice-title': 'Notice Board',
        'notice-breadcrumb': 'Home / Notice',
        'search-notice': 'Search notices...',
        'all': 'All',
        'academic': 'Academic',
        'exam': 'Exam',
        'event': 'Event',
        'holiday': 'Holiday',

        // Teachers Page
        'teachers-title-page': 'Our Teachers',
        'teachers-breadcrumb': 'Home / Teachers',
        'all-dept': 'All Departments',

        // Gallery Page
        'gallery-title-page': 'Our Gallery',
        'gallery-breadcrumb': 'Home / Gallery',

        // Contact Page
        'contact-title': 'Contact Us',
        'contact-breadcrumb': 'Home / Contact',
        'contact-form-title': 'Send us a Message',
        'form-name': 'Your Name',
        'form-email': 'Your Email',
        'form-subject': 'Subject',
        'form-message': 'Your Message',
        'form-send': 'Send Message',
        'faq-title': 'Frequently Asked Questions',
        'faq-1-q': 'What are the school hours?',
        'faq-1-a': 'School hours are from 8:00 AM to 2:30 PM, Monday through Friday.',
        'faq-2-q': 'How do I apply for admission?',
        'faq-2-a': 'You can apply online through our website or visit the school office for an admission form.',
        'faq-3-q': 'What documents are required for admission?',
        'faq-3-a': 'Birth certificate, previous school records, passport photos, and proof of residence.',
        'faq-4-q': 'Is transportation provided?',
        'faq-4-a': 'Yes, we have a fleet of school buses covering major routes in the city.',
        'faq-5-q': 'What extracurricular activities are offered?',
        'faq-5-a': 'We offer sports, music, art, drama, debate, robotics, and many more activities.',

        // Language Switcher
        'lang-en': 'EN',
        'lang-bn': 'BN'
    },

    bn: {
        // Navbar
        'nav-home': 'হোম',
        'nav-about': 'আমাদের সম্পর্কে',
        'nav-academics': 'একাডেমিক',
        'nav-notice': 'নোটিশ',
        'nav-teachers': 'শিক্ষক',
        'nav-gallery': 'গ্যালারি',
        'nav-contact': 'যোগাযোগ',
        'admission-btn': 'ভর্তি চলছে',

        // Hero
        'hero-subtitle': 'স্বাগতম',
        'hero-title': 'মানসম্মত শিক্ষার মাধ্যমে ভবিষ্যতের নেতা গঠন',
        'hero-typed-1': 'শিক্ষায় শ্রেষ্ঠত্ব',
        'hero-typed-2': 'চরিত্র গঠন',
        'hero-typed-3': 'নেতা সৃষ্টি',
        'hero-desc': '১৯৯৫ সাল থেকে শিক্ষার্থীদের একাডেমিক, সামাজিক ও মানসিক বিকাশে একটি পুষ্টিকর পরিবেশ প্রদান।',
        'hero-btn-1': 'আরও দেখুন',
        'hero-btn-2': 'যোগাযোগ করুন',

        // Welcome
        'welcome-title': 'আমাদের স্কুলে স্বাগতম',
        'welcome-desc': 'আমরা শিক্ষার্থীদের সফল ভবিষ্যতের জন্য প্রস্তুত করতে একটি ব্যতিক্রমী শিক্ষার অভিজ্ঞতা প্রদানে নিবেদিত।',
        'welcome-feature-1': '২৫+ বছর শিক্ষার শ্রেষ্ঠত্ব',
        'welcome-feature-2': 'অভিজ্ঞ ও নিবেদিত শিক্ষক',
        'welcome-feature-3': 'অত্যাধুনিক সুবিধা',
        'welcome-feature-4': 'সর্বাঙ্গীণ উন্নয়ন পদ্ধতি',

        // Counters
        'counter-students': 'শিক্ষার্থী',
        'counter-teachers': 'শিক্ষক',
        'counter-awards': 'পুরস্কার',
        'counter-years': 'বছরের শ্রেষ্ঠত্ব',

        // About Preview
        'about-preview-title': 'কেন আমাদের স্কুল?',
        'about-card-1': 'একাডেমিক শ্রেষ্ঠত্ব',
        'about-card-1-desc': 'একাডেমিক কঠোরতা এবং বুদ্ধিবৃত্তিক বিকাশের উপর ফোকাস সহ ব্যাপক পাঠ্যক্রম।',
        'about-card-2': 'আধুনিক সুবিধা',
        'about-card-2-desc': 'সুসজ্জিত ল্যাব, গ্রন্থাগার, খেলার মাঠ এবং স্মার্ট ক্লাসরুম।',
        'about-card-3': 'বিশেষজ্ঞ শিক্ষক',
        'about-card-3-desc': 'শিক্ষার্থীদের সাফল্যের জন্য নিবেদিত উচ্চ যোগ্য শিক্ষক।',
        'about-card-4': 'চরিত্র গঠন',
        'about-card-4-desc': 'নৈতিক মূল্যবোধ, শৃঙ্খলা এবং ব্যক্তিত্ব বিকাশের উপর ফোকাস।',

        // Notices
        'notices-title': 'সর্বশেষ নোটিশ',
        'notice-1': 'বার্ষিক ক্রীড়া দিবস - ১৫ ডিসেম্বর',
        'notice-1-desc': 'বছরের সবচেয়ে প্রতীক্ষিত ইভেন্টের জন্য প্রস্তুত হন!',
        'notice-2': 'অভিভাবক-শিক্ষক সভার সময়সূচী',
        'notice-2-desc': 'আগামী মাসে পিটিএম নির্ধারিত। আপনার সন্তানের অগ্রগতি দেখুন।',
        'notice-3': 'শীতকালীন ছুটির নোটিশ',
        'notice-3-desc': '২৫ ডিসেম্বর থেকে ৫ জানুয়ারি পর্যন্ত স্কুল বন্ধ থাকবে।',
        'view-all-notices': 'সব নোটিশ দেখুন',

        // Teachers
        'teachers-title': 'আমাদের দক্ষ শিক্ষক',
        'teacher-1': 'ডা. সারাহ জনসন',
        'teacher-2': 'অধ্যাপক মাইকেল চেন',
        'teacher-3': 'মিসেস এমিলি উইলিয়ামস',

        // Gallery
        'gallery-title': 'আমাদের গ্যালারি',
        'gallery-view-more': 'সম্পূর্ণ গ্যালারি দেখুন',

        // Testimonials
        'testimonials-title': 'অভিভাবকরা কী বলেন',
        'testimonial-1': 'এই স্কুলটি আমার সন্তানের জীবন বদলে দিয়েছে। শিক্ষকরা অসাধারণ এবং পরিবেশটি পুষ্টিকর।',
        'testimonial-1-author': 'জন ডো',
        'testimonial-1-pos': 'পঞ্চম শ্রেণির শিক্ষার্থীর অভিভাবক',
        'testimonial-2': 'চমৎকার একাডেমিক প্রোগ্রাম এবং দুর্দান্ত সহশিক্ষামূলক কার্যক্রম। অত্যন্ত সুপারিশ করছি!',
        'testimonial-2-author': 'জেন স্মিথ',
        'testimonial-2-pos': 'অষ্টম শ্রেণির শিক্ষার্থীর অভিভাবক',
        'testimonial-3': 'এই স্কুলের সর্বাঙ্গীণ উন্নয়ন পদ্ধতি সত্যিই প্রশংসনীয়। আমার সন্তানেরা স্কুলে যেতে ভালোবাসে!',
        'testimonial-3-author': 'রবার্ট উইলসন',
        'testimonial-3-pos': 'তৃতীয় শ্রেণির শিক্ষার্থীর অভিভাবক',

        // Contact Preview
        'contact-preview-title': 'যোগাযোগ করুন',
        'contact-address': '১২৩ এডুকেশন লেন, একাডেমিক সিটি, এসি ১২৩৪৫',
        'contact-phone': '+১ (৫৫৫) ১২৩-৪৫৬৭',
        'contact-email': 'info@schoolexample.com',

        // Footer
        'footer-desc': 'উজ্জ্বল ভবিষ্যতের জন্য মানসম্মত শিক্ষা এবং তরুণ মনের লালন-পালন।',
        'footer-quick-links': 'দ্রুত লিংক',
        'footer-contact': 'যোগাযোগের তথ্য',
        'footer-newsletter': 'নিউজলেটার',
        'footer-newsletter-desc': 'আমাদের স্কুলের সর্বশেষ আপডেট পেতে সাবস্ক্রাইব করুন।',
        'footer-subscribe': 'সাবস্ক্রাইব',
        'footer-rights': '© ২০২৬ স্ট্যান্ডার্ড স্কুল। সর্বস্বত্ব সংরক্ষিত।',

        // About Page
        'about-title': 'আমাদের সম্পর্কে',
        'about-breadcrumb': 'হোম / আমাদের সম্পর্কে',
        'about-intro': '২৫ বছরেরও বেশি সময় ধরে, আমাদের প্রতিষ্ঠান একাডেমিক শ্রেষ্ঠত্বের একটি আলোকবর্তিকা, তরুণ মনকে লালন করে এবং ভবিষ্যতের নেতা গঠন করে।',
        'mission-title': 'আমাদের লক্ষ্য',
        'mission-desc': 'একটি ব্যাপক এবং অন্তর্ভুক্তিমূলক শিক্ষা প্রদান যা একাডেমিক শ্রেষ্ঠত্ব, সমালোচনামূলক চিন্তাভাবনা এবং চরিত্র বিকাশকে উৎসাহিত করে।',
        'vision-title': 'আমাদের দৃষ্টিভঙ্গি',
        'vision-desc': 'একটি নেতৃস্থানীয় শিক্ষাপ্রতিষ্ঠান হতে যা বিশ্বব্যাপী দক্ষ, সামাজিকভাবে দায়িত্বশীল এবং নৈতিকভাবে ভিত্তিশীল ব্যক্তি তৈরি করে।',
        'history-title': 'আমাদের ইতিহাস',
        'history-1': 'স্কুল প্রতিষ্ঠিত',
        'history-1-desc': 'আমাদের স্কুল মাত্র ৫০ জন শিক্ষার্থী এবং ৫ জন শিক্ষক নিয়ে প্রতিষ্ঠিত হয়েছিল।',
        'history-2': 'প্রথম ব্যাচের স্নাতক',
        'history-2-desc': 'আমাদের প্রথম ব্যাচের শিক্ষার্থীরা অসাধারণ ফলাফল নিয়ে স্নাতক হয়েছে।',
        'history-3': 'নতুন ক্যাম্পাস উদ্বোধন',
        'history-3-desc': 'আমরা আধুনিক সুবিধাসম্পন্ন আমাদের অত্যাধুনিক ক্যাম্পাসে স্থানান্তরিত হয়েছি।',
        'history-4': '২৫ বছরের শ্রেষ্ঠত্ব',
        'history-4-desc': 'শিক্ষার শ্রেষ্ঠত্ব এবং উদ্ভাবনের ২৫ বছর উদযাপন।',
        'principal-title': 'অধ্যক্ষের বাণী',
        'principal-desc': 'আমাদের স্কুলে স্বাগতম! আমাদের প্রতিষ্ঠানে, আমরা প্রতিটি শিক্ষার্থীর সম্ভাবনা লালন করতে বিশ্বাস করি। আমাদের নিবেদিত শিক্ষক, ব্যাপক পাঠ্যক্রম এবং সহায়ক পরিবেশ একাডেমিক এবং ব্যক্তিগত বিকাশের জন্য নিখুঁত ভিত্তি তৈরি করে। একসাথে, আমরা কেবল সফল শিক্ষার্থীই নয়, দায়িত্বশীল বিশ্ব নাগরিকও গড়ে তুলি।',
        'principal-name': 'ডা. জেমস অ্যান্ডারসন',
        'principal-pos': 'অধ্যক্ষ',
        'why-choose-title': 'কেন আমাদের বেছে নেবেন',
        'why-1': 'অভিজ্ঞ শিক্ষক',
        'why-1-desc': 'আমাদের শিক্ষকরা বছরের পর বছর অভিজ্ঞতা সহ অত্যন্ত যোগ্য।',
        'why-2': 'আধুনিক অবকাঠামো',
        'why-2-desc': 'স্মার্ট ক্লাসরুম, ল্যাব এবং খেলাধুলার সুবিধা।',
        'why-3': 'সর্বাঙ্গীণ শিক্ষা',
        'why-3-desc': 'একাডেমিক, খেলাধুলা, শিল্প এবং চরিত্রের উপর ফোকাস।',
        'why-4': 'বৈশ্বিক দৃষ্টিভঙ্গি',
        'why-4-desc': 'আন্তর্জাতিক পাঠ্যক্রম এবং বিনিময় প্রোগ্রাম।',

        // Academics Page
        'academics-title': 'একাডেমিক',
        'academics-breadcrumb': 'হোম / একাডেমিক',
        'tab-syllabus': 'সিলেবাস',
        'tab-books': 'বইয়ের তালিকা',
        'tab-exam': 'পরীক্ষার সময়সূচী',
        'tab-admission': 'ভর্তি',
        'tab-routine': 'ক্লাস রুটিন',
        'download': 'ডাউনলোড',

        // Notice Page
        'notice-title': 'নোটিশ বোর্ড',
        'notice-breadcrumb': 'হোম / নোটিশ',
        'search-notice': 'নোটিশ খুঁজুন...',
        'all': 'সব',
        'academic': 'একাডেমিক',
        'exam': 'পরীক্ষা',
        'event': 'ইভেন্ট',
        'holiday': 'ছুটি',

        // Teachers Page
        'teachers-title-page': 'আমাদের শিক্ষক',
        'teachers-breadcrumb': 'হোম / শিক্ষক',
        'all-dept': 'সব বিভাগ',

        // Gallery Page
        'gallery-title-page': 'আমাদের গ্যালারি',
        'gallery-breadcrumb': 'হোম / গ্যালারি',

        // Contact Page
        'contact-title': 'যোগাযোগ',
        'contact-breadcrumb': 'হোম / যোগাযোগ',
        'contact-form-title': 'আমাদের একটি বার্তা পাঠান',
        'form-name': 'আপনার নাম',
        'form-email': 'আপনার ইমেইল',
        'form-subject': 'বিষয়',
        'form-message': 'আপনার বার্তা',
        'form-send': 'বার্তা পাঠান',
        'faq-title': 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
        'faq-1-q': 'স্কুলের সময় কত?',
        'faq-1-a': 'স্কুলের সময় সকাল ৮:০০ টা থেকে বিকাল ২:৩০ টা পর্যন্ত, সোমবার থেকে শুক্রবার।',
        'faq-2-q': 'ভর্তির জন্য কীভাবে আবেদন করব?',
        'faq-2-a': 'আপনি আমাদের ওয়েবসাইটের মাধ্যমে অনলাইনে আবেদন করতে পারেন অথবা ভর্তি ফর্মের জন্য স্কুল অফিসে আসতে পারেন।',
        'faq-3-q': 'ভর্তির জন্য কী কী ডকুমেন্ট প্রয়োজন?',
        'faq-3-a': 'জন্ম সনদ, পূর্ববর্তী স্কুলের রেকর্ড, পাসপোর্ট সাইজ ছবি এবং বসবাসের প্রমাণ।',
        'faq-4-q': 'পরিবহন সুবিধা আছে কি?',
        'faq-4-a': 'হ্যাঁ, শহরের প্রধান রুটগুলি কভার করে আমাদের স্কুল বাসের একটি বহর রয়েছে।',
        'faq-5-q': 'কী কী সহশিক্ষামূলক কার্যক্রম দেওয়া হয়?',
        'faq-5-a': 'আমরা খেলাধুলা, সঙ্গীত, শিল্প, নাটক, বিতর্ক, রোবোটিক্স এবং আরও অনেক কার্যক্রম অফার করি।',

        // Language Switcher
        'lang-en': 'ইংরেজি',
        'lang-bn': 'বাংলা'
    }
};

// Current language
let currentLang = 'en';

// Function to translate page
function translatePage(lang) {
    currentLang = lang;
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.setAttribute('placeholder', translations[lang][key]);
            } else {
                element.innerHTML = translations[lang][key];
            }
        }
    });

    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.lang-btn[data-lang="${lang}"]`)?.classList.add('active');

    // Store preference
    localStorage.setItem('school-lang', lang);
}

// Initialize language
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('school-lang') || 'en';
    translatePage(savedLang);
});

// ===== DARK/LIGHT MODE =====
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('school-theme', newTheme);

    // Update icon
    const icon = document.querySelector('.theme-toggle i');
    if (icon) {
        icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Initialize theme
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('school-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const icon = document.querySelector('.theme-toggle i');
    if (icon) {
        icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
});

// ===== NAVBAR SCROLL EFFECT =====
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.main-navbar');
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('navbar-scrolled');
        } else {
            navbar?.classList.remove('navbar-scrolled');
        }

        // Scroll to top button
        if (window.scrollY > 300) {
            scrollTopBtn?.classList.add('show');
        } else {
            scrollTopBtn?.classList.remove('show');
        }
    });

    // Scroll to top
    scrollTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
    const counters = document.querySelectorAll('.counter-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
                if (counter.dataset.suffix) {
                    counter.textContent += counter.dataset.suffix;
                }
            }
        };

        updateCounter();
    });
}

// ===== TYPING EFFECT =====
class TypingEffect {
    constructor(element, words, period = 3000) {
        this.element = element;
        this.words = words;
        this.period = period;
        this.loopNum = 0;
        this.isDeleting = false;
        this.txt = '';
        this.type();
    }

    type() {
        const i = this.loopNum % this.words.length;
        const fullTxt = this.words[i];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.element.innerHTML = this.txt;

        let delta = 200 - Math.random() * 100;

        if (this.isDeleting) {
            delta /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            delta = this.period;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.loopNum++;
            delta = 500;
        }

        setTimeout(() => this.type(), delta);
    }
}

// Initialize typing effect
document.addEventListener('DOMContentLoaded', () => {
    const typedElement = document.querySelector('.typed-text');
    if (typedElement) {
        const words = [
            typedElement.getAttribute('data-type-1') || 'Excellence in Education',
            typedElement.getAttribute('data-type-2') || 'Building Character',
            typedElement.getAttribute('data-type-3') || 'Creating Leaders'
        ];
        new TypingEffect(typedElement, words);
    }
});

// ===== INITIALIZE AOS =====
document.addEventListener('DOMContentLoaded', () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-in-out'
        });
    }
});

// ===== INITIALIZE SWIPER =====
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Swiper !== 'undefined') {
        // Hero Slider
        const heroSwiper = new Swiper('.hero-slider', {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.hero-slider .swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.hero-slider .swiper-button-next',
                prevEl: '.hero-slider .swiper-button-prev',
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
        });

        // Testimonial Slider
        const testimonialSwiper = new Swiper('.testimonial-slider', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.testimonial-slider .swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 3,
                },
            },
        });
    }
});

// ===== GALLERY LIGHTBOX =====
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox?.querySelector('img');
    const lightboxClose = lightbox?.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img && lightbox && lightboxImg) {
                lightboxImg.src = img.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === lightboxClose) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox?.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// ===== TEACHER FILTER =====
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const teacherCards = document.querySelectorAll('.teacher-card-full');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            teacherCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-department') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
});

// ===== NOTICE SEARCH =====
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('noticeSearch');
    const categoryBadges = document.querySelectorAll('.category-badge');
    const noticeItems = document.querySelectorAll('.notice-item');

    searchInput?.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        noticeItems.forEach(item => {
            const title = item.querySelector('h5')?.textContent?.toLowerCase() || '';
            const desc = item.querySelector('p')?.textContent?.toLowerCase() || '';
            if (title.includes(searchTerm) || desc.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });

    categoryBadges.forEach(badge => {
        badge.addEventListener('click', () => {
            categoryBadges.forEach(b => b.classList.remove('active'));
            badge.classList.add('active');

            const category = badge.getAttribute('data-category');
            noticeItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});

// ===== CONTACT FORM VALIDATION =====
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;
        const inputs = contactForm.querySelectorAll('[required]');

        inputs.forEach(input => {
            const errorDiv = input.nextElementSibling;
            if (!input.value.trim()) {
                input.classList.add('is-invalid');
                if (errorDiv) errorDiv.style.display = 'block';
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
                if (errorDiv) errorDiv.style.display = 'none';
            }

            if (input.type === 'email' && input.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    input.classList.add('is-invalid');
                    if (errorDiv) errorDiv.textContent = 'Please enter a valid email address';
                    if (errorDiv) errorDiv.style.display = 'block';
                    isValid = false;
                }
            }
        });

        if (isValid) {
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            // Simulate sending
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                submitBtn.classList.remove('btn-primary-custom');
                submitBtn.classList.add('btn-success');
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.innerHTML = 'Send Message';
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('btn-success');
                    submitBtn.classList.add('btn-primary-custom');
                }, 3000);
            }, 2000);
        }
    });

    // Remove validation on input
    contactForm?.querySelectorAll('[required]').forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('is-invalid');
            const errorDiv = input.nextElementSibling;
            if (errorDiv) errorDiv.style.display = 'none';
        });
    });
});

// ===== NEWSLETTER SUBSCRIPTION =====
document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        const email = input.value.trim();

        if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            input.value = '';
            input.placeholder = 'Subscribed successfully!';
            setTimeout(() => {
                input.placeholder = 'Enter your email';
            }, 3000);
        }
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// ===== ACTIVE NAV LINK HIGHLIGHT =====
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar .nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
});

// ===== COUNTER ON SCROLL =====
document.addEventListener('DOMContentLoaded', () => {
    const counterSection = document.querySelector('.counter-section');
    if (counterSection) {
        let animated = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    animateCounters();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counterSection);
    }
});

// ===== NAVBAR COLLAPSE ON CLICK (MOBILE) =====
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
});

// ===== CONSOLE WELCOME =====
console.log('%c Standard School Website ', 'background: #0a2a4a; color: #ffd700; font-size: 18px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
console.log('%c Built with ❤️ by Professional Web Designer ', 'color: #4a9eff; font-size: 14px;');