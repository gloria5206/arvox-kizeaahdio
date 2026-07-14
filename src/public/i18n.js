(function () {
  const STORAGE_KEY = "arvox-language";
  const rtlLanguages = new Set(["ar"]);

  const dictionaries = {
    vi: {
      "Home": "Trang chủ",
      "Products": "Sản phẩm",
      "Solutions": "Giải pháp",
      "OEM/ODM": "OEM/ODM",
      "About": "Giới thiệu",
      "Contact": "Liên hệ",
      "Form": "Biểu mẫu",
      "Language": "Ngôn ngữ",
      "Get a Quote": "Nhận báo giá",
      "Email Us": "Gửi email",
      "Product Center": "Trung tâm sản phẩm",
      "Choose ARVOX systems by product line": "Chọn hệ thống ARVOX theo dòng sản phẩm",
      "Fast access for distributors, project buyers and OEM/ODM partners sourcing complete audio systems.": "Truy cập nhanh cho nhà phân phối, người mua dự án và đối tác OEM/ODM đang tìm hệ thống âm thanh hoàn chỉnh.",
      "20+ Years": "Hơn 20 năm",
      "98 Countries": "98 quốc gia",
      "Public Address System": "Hệ thống phát thanh công cộng",
      "PA amplifier, IP broadcast, voice alarm, BGM": "Amply PA, phát thanh IP, báo động giọng nói, nhạc nền",
      "Conference System": "Hệ thống hội nghị",
      "Wired, wireless, Dante, interpretation, voting": "Có dây, không dây, Dante, phiên dịch, biểu quyết",
      "Professional Sound System": "Hệ thống âm thanh chuyên nghiệp",
      "Speaker, line array, DSP amplifier, processor": "Loa, line array, amply DSP, bộ xử lý",
      "OEM/ODM Audio": "Âm thanh OEM/ODM",
      "Private label, enclosure, firmware and packing": "Nhãn riêng, vỏ máy, firmware và đóng gói",
      "Application Solutions": "Giải pháp ứng dụng",
      "Match audio systems to local project scenarios": "Kết nối hệ thống âm thanh với từng bối cảnh dự án",
      "Organized for overseas engineering buyers who need fast browsing and clear solution paths.": "Dành cho người mua kỹ thuật quốc tế cần xem nhanh và chọn giải pháp rõ ràng.",
      "Airport & Station": "Sân bay & Nhà ga",
      "School & Campus": "Trường học & Khuôn viên",
      "Hotel & Convention": "Khách sạn & Hội nghị",
      "Commercial Building": "Tòa nhà thương mại",
      "Conference Room": "Phòng hội nghị",
      "OEM/ODM Project": "Dự án OEM/ODM",
      "Factory direct": "Trực tiếp từ nhà máy",
      "OEM/ODM support": "Hỗ trợ OEM/ODM",
      "2-year warranty": "Bảo hành 2 năm",
      "Professional Manufacturing": "Sản xuất chuyên nghiệp",
      "ARVOX is a Guangzhou source manufacturer for public address systems, conference systems and professional sound systems, built for distributors, system integrators and OEM/ODM partners.": "ARVOX là nhà sản xuất gốc tại Quảng Châu cho hệ thống phát thanh công cộng, hội nghị và âm thanh chuyên nghiệp, phục vụ nhà phân phối, tích hợp hệ thống và đối tác OEM/ODM.",
      "Start OEM/ODM Project": "Bắt đầu dự án OEM/ODM",
      "Explore Systems": "Khám phá hệ thống",
      "IP Network Conference System": "Hệ thống hội nghị mạng IP",
      "Full Range Public Address System": "Dòng hệ thống phát thanh đầy đủ",
      "Years manufacturing experience": "Năm kinh nghiệm sản xuất",
      "Modern production base": "Cơ sở sản xuất hiện đại",
      "Countries served worldwide": "Quốc gia đã phục vụ",
      "Product warranty": "Bảo hành sản phẩm",
      "One manufacturer, three audio system lines": "Một nhà sản xuất, ba dòng hệ thống âm thanh",
      "Clear product architecture helps overseas buyers find the right category quickly.": "Cấu trúc sản phẩm rõ ràng giúp khách hàng quốc tế tìm đúng danh mục nhanh hơn.",
      "View Power Amplifier": "Xem amply công suất",
      "Manufacturing depth that supports long-term channel growth": "Năng lực sản xuất hỗ trợ tăng trưởng kênh dài hạn",
      "OEM/ODM cooperation workflow": "Quy trình hợp tác OEM/ODM",
      "Quality control for international B2B buyers": "Kiểm soát chất lượng cho khách hàng B2B quốc tế",
      "Build your next audio product line with ARVOX": "Xây dựng dòng sản phẩm âm thanh tiếp theo cùng ARVOX",
      "Open in OpenStreetMap": "Mở trên OpenStreetMap",
      "Name": "Họ tên",
      "Email": "Email",
      "Country": "Quốc gia",
      "Company Type": "Loại công ty",
      "Tell us your product requirement": "Cho chúng tôi biết nhu cầu sản phẩm",
      "Submit Inquiry": "Gửi yêu cầu",
      "CONTACT ARVOX": "LIÊN HỆ ARVOX",
      "Build your next audio project with a source manufacturer": "Xây dựng dự án âm thanh tiếp theo với nhà sản xuất gốc",
      "Sales Support": "Hỗ trợ bán hàng",
      "Talk to ARVOX": "Trao đổi với ARVOX",
      "Company Information": "Thông tin công ty",
      "Address": "Địa chỉ",
      "Product Lines": "Dòng sản phẩm",
      "Quick Inquiry": "Yêu cầu nhanh",
      "Request a quote": "Yêu cầu báo giá",
      "Phone / WhatsApp": "Điện thoại / WhatsApp",
      "Product Requirement": "Nhu cầu sản phẩm",
      "Message": "Tin nhắn",
      "Visit Our Office": "Thăm văn phòng",
      "Find ARVOX in Guangzhou, China": "Tìm ARVOX tại Quảng Châu, Trung Quốc"
    },
    fr: {
      "Home": "Accueil",
      "Products": "Produits",
      "Solutions": "Solutions",
      "OEM/ODM": "OEM/ODM",
      "About": "À propos",
      "Contact": "Contact",
      "Form": "Formulaire",
      "Language": "Langue",
      "Get a Quote": "Demander un devis",
      "Email Us": "Nous écrire",
      "Product Center": "Centre produits",
      "Choose ARVOX systems by product line": "Choisissez les systèmes ARVOX par gamme",
      "Fast access for distributors, project buyers and OEM/ODM partners sourcing complete audio systems.": "Accès rapide pour distributeurs, acheteurs de projets et partenaires OEM/ODM recherchant des systèmes audio complets.",
      "20+ Years": "20+ ans",
      "98 Countries": "98 pays",
      "Public Address System": "Système de sonorisation publique",
      "PA amplifier, IP broadcast, voice alarm, BGM": "Amplificateur PA, diffusion IP, alarme vocale, musique d'ambiance",
      "Conference System": "Système de conférence",
      "Wired, wireless, Dante, interpretation, voting": "Filaire, sans fil, Dante, interprétation, vote",
      "Professional Sound System": "Système audio professionnel",
      "Speaker, line array, DSP amplifier, processor": "Enceinte, line array, amplificateur DSP, processeur",
      "OEM/ODM Audio": "Audio OEM/ODM",
      "Private label, enclosure, firmware and packing": "Marque privée, boîtier, firmware et emballage",
      "Application Solutions": "Solutions d'application",
      "Match audio systems to local project scenarios": "Associer les systèmes audio aux scénarios de projet",
      "Organized for overseas engineering buyers who need fast browsing and clear solution paths.": "Conçu pour les acheteurs techniques internationaux qui veulent parcourir vite et choisir clairement.",
      "Airport & Station": "Aéroport & gare",
      "School & Campus": "École & campus",
      "Hotel & Convention": "Hôtel & congrès",
      "Commercial Building": "Bâtiment commercial",
      "Conference Room": "Salle de conférence",
      "OEM/ODM Project": "Projet OEM/ODM",
      "Factory direct": "Direct usine",
      "OEM/ODM support": "Support OEM/ODM",
      "2-year warranty": "Garantie 2 ans",
      "Professional Manufacturing": "Fabrication professionnelle",
      "ARVOX is a Guangzhou source manufacturer for public address systems, conference systems and professional sound systems, built for distributors, system integrators and OEM/ODM partners.": "ARVOX est un fabricant source basé à Guangzhou pour les systèmes de sonorisation publique, de conférence et d'audio professionnel, destiné aux distributeurs, intégrateurs et partenaires OEM/ODM.",
      "Start OEM/ODM Project": "Démarrer un projet OEM/ODM",
      "Explore Systems": "Explorer les systèmes",
      "IP Network Conference System": "Système de conférence réseau IP",
      "Full Range Public Address System": "Gamme complète de sonorisation publique",
      "Years manufacturing experience": "Années d'expérience de fabrication",
      "Modern production base": "Base de production moderne",
      "Countries served worldwide": "Pays servis dans le monde",
      "Product warranty": "Garantie produit",
      "One manufacturer, three audio system lines": "Un fabricant, trois gammes de systèmes audio",
      "Clear product architecture helps overseas buyers find the right category quickly.": "Une architecture produit claire aide les acheteurs internationaux à trouver rapidement la bonne catégorie.",
      "View Power Amplifier": "Voir l'amplificateur de puissance",
      "Manufacturing depth that supports long-term channel growth": "Une profondeur industrielle pour soutenir la croissance des canaux",
      "OEM/ODM cooperation workflow": "Processus de coopération OEM/ODM",
      "Quality control for international B2B buyers": "Contrôle qualité pour acheteurs B2B internationaux",
      "Build your next audio product line with ARVOX": "Construisez votre prochaine gamme audio avec ARVOX",
      "Open in OpenStreetMap": "Ouvrir dans OpenStreetMap",
      "Name": "Nom",
      "Email": "Email",
      "Country": "Pays",
      "Company Type": "Type d'entreprise",
      "Tell us your product requirement": "Décrivez votre besoin produit",
      "Submit Inquiry": "Envoyer la demande",
      "CONTACT ARVOX": "CONTACTER ARVOX",
      "Build your next audio project with a source manufacturer": "Construisez votre prochain projet audio avec un fabricant source",
      "Sales Support": "Support commercial",
      "Talk to ARVOX": "Parler à ARVOX",
      "Company Information": "Informations société",
      "Address": "Adresse",
      "Product Lines": "Gammes de produits",
      "Quick Inquiry": "Demande rapide",
      "Request a quote": "Demander un devis",
      "Phone / WhatsApp": "Téléphone / WhatsApp",
      "Product Requirement": "Besoin produit",
      "Message": "Message",
      "Visit Our Office": "Visiter notre bureau",
      "Find ARVOX in Guangzhou, China": "Trouver ARVOX à Guangzhou, Chine"
    },
    ru: {
      "Home": "Главная",
      "Products": "Продукты",
      "Solutions": "Решения",
      "OEM/ODM": "OEM/ODM",
      "About": "О нас",
      "Contact": "Контакты",
      "Form": "Форма",
      "Language": "Язык",
      "Get a Quote": "Получить цену",
      "Email Us": "Написать нам",
      "Product Center": "Центр продуктов",
      "Choose ARVOX systems by product line": "Выберите системы ARVOX по продуктовой линии",
      "Fast access for distributors, project buyers and OEM/ODM partners sourcing complete audio systems.": "Быстрый доступ для дистрибьюторов, проектных покупателей и OEM/ODM партнеров, ищущих комплексные аудиосистемы.",
      "20+ Years": "20+ лет",
      "98 Countries": "98 стран",
      "Public Address System": "Система оповещения",
      "PA amplifier, IP broadcast, voice alarm, BGM": "PA усилитель, IP-вещание, голосовая тревога, фоновая музыка",
      "Conference System": "Конференц-система",
      "Wired, wireless, Dante, interpretation, voting": "Проводная, беспроводная, Dante, перевод, голосование",
      "Professional Sound System": "Профессиональная звуковая система",
      "Speaker, line array, DSP amplifier, processor": "Акустика, линейный массив, DSP усилитель, процессор",
      "OEM/ODM Audio": "OEM/ODM аудио",
      "Private label, enclosure, firmware and packing": "Частная марка, корпус, прошивка и упаковка",
      "Application Solutions": "Прикладные решения",
      "Match audio systems to local project scenarios": "Подбор аудиосистем под сценарии проекта",
      "Organized for overseas engineering buyers who need fast browsing and clear solution paths.": "Для зарубежных инженерных покупателей, которым нужен быстрый просмотр и понятный выбор решения.",
      "Airport & Station": "Аэропорт и вокзал",
      "School & Campus": "Школа и кампус",
      "Hotel & Convention": "Отель и конференц-центр",
      "Commercial Building": "Коммерческое здание",
      "Conference Room": "Конференц-зал",
      "OEM/ODM Project": "OEM/ODM проект",
      "Factory direct": "Напрямую с завода",
      "OEM/ODM support": "Поддержка OEM/ODM",
      "2-year warranty": "Гарантия 2 года",
      "Professional Manufacturing": "Профессиональное производство",
      "ARVOX is a Guangzhou source manufacturer for public address systems, conference systems and professional sound systems, built for distributors, system integrators and OEM/ODM partners.": "ARVOX — завод-изготовитель в Гуанчжоу для систем оповещения, конференц-систем и профессионального звука, работающий с дистрибьюторами, интеграторами и OEM/ODM партнерами.",
      "Start OEM/ODM Project": "Начать OEM/ODM проект",
      "Explore Systems": "Изучить системы",
      "IP Network Conference System": "IP сетевая конференц-система",
      "Full Range Public Address System": "Полная линейка систем оповещения",
      "Years manufacturing experience": "Лет производственного опыта",
      "Modern production base": "Современная производственная база",
      "Countries served worldwide": "Стран по всему миру",
      "Product warranty": "Гарантия на продукт",
      "One manufacturer, three audio system lines": "Один производитель, три линейки аудиосистем",
      "Clear product architecture helps overseas buyers find the right category quickly.": "Понятная структура продукта помогает зарубежным покупателям быстро найти нужную категорию.",
      "View Power Amplifier": "Смотреть усилитель мощности",
      "Manufacturing depth that supports long-term channel growth": "Производственные возможности для долгосрочного роста каналов",
      "OEM/ODM cooperation workflow": "Процесс сотрудничества OEM/ODM",
      "Quality control for international B2B buyers": "Контроль качества для международных B2B покупателей",
      "Build your next audio product line with ARVOX": "Создайте следующую аудиолинейку с ARVOX",
      "Open in OpenStreetMap": "Открыть в OpenStreetMap",
      "Name": "Имя",
      "Email": "Email",
      "Country": "Страна",
      "Company Type": "Тип компании",
      "Tell us your product requirement": "Опишите ваши требования к продукту",
      "Submit Inquiry": "Отправить запрос",
      "CONTACT ARVOX": "СВЯЗАТЬСЯ С ARVOX",
      "Build your next audio project with a source manufacturer": "Создайте следующий аудиопроект с заводом-производителем",
      "Sales Support": "Поддержка продаж",
      "Talk to ARVOX": "Связаться с ARVOX",
      "Company Information": "Информация о компании",
      "Address": "Адрес",
      "Product Lines": "Линейки продуктов",
      "Quick Inquiry": "Быстрый запрос",
      "Request a quote": "Запросить цену",
      "Phone / WhatsApp": "Телефон / WhatsApp",
      "Product Requirement": "Требования к продукту",
      "Message": "Сообщение",
      "Visit Our Office": "Посетите наш офис",
      "Find ARVOX in Guangzhou, China": "Найдите ARVOX в Гуанчжоу, Китай"
    },
    de: {
      "Home": "Startseite",
      "Products": "Produkte",
      "Solutions": "Lösungen",
      "OEM/ODM": "OEM/ODM",
      "About": "Über uns",
      "Contact": "Kontakt",
      "Form": "Formular",
      "Language": "Sprache",
      "Get a Quote": "Angebot anfragen",
      "Email Us": "E-Mail senden",
      "Product Center": "Produktzentrum",
      "Choose ARVOX systems by product line": "ARVOX Systeme nach Produktlinie wählen",
      "Fast access for distributors, project buyers and OEM/ODM partners sourcing complete audio systems.": "Schneller Zugriff für Distributoren, Projektkäufer und OEM/ODM-Partner, die komplette Audiosysteme suchen.",
      "20+ Years": "20+ Jahre",
      "98 Countries": "98 Länder",
      "Public Address System": "Beschallungsanlage",
      "PA amplifier, IP broadcast, voice alarm, BGM": "PA-Verstärker, IP-Broadcast, Sprachalarm, Hintergrundmusik",
      "Conference System": "Konferenzsystem",
      "Wired, wireless, Dante, interpretation, voting": "Kabelgebunden, drahtlos, Dante, Dolmetschen, Abstimmung",
      "Professional Sound System": "Professionelles Soundsystem",
      "Speaker, line array, DSP amplifier, processor": "Lautsprecher, Line Array, DSP-Verstärker, Prozessor",
      "OEM/ODM Audio": "OEM/ODM Audio",
      "Private label, enclosure, firmware and packing": "Private Label, Gehäuse, Firmware und Verpackung",
      "Application Solutions": "Anwendungslösungen",
      "Match audio systems to local project scenarios": "Audiosysteme passend zu Projektszenarien auswählen",
      "Organized for overseas engineering buyers who need fast browsing and clear solution paths.": "Für internationale technische Käufer, die schnell klare Lösungspfade finden möchten.",
      "Airport & Station": "Flughafen & Bahnhof",
      "School & Campus": "Schule & Campus",
      "Hotel & Convention": "Hotel & Kongress",
      "Commercial Building": "Gewerbegebäude",
      "Conference Room": "Konferenzraum",
      "OEM/ODM Project": "OEM/ODM-Projekt",
      "Factory direct": "Direkt ab Werk",
      "OEM/ODM support": "OEM/ODM-Unterstützung",
      "2-year warranty": "2 Jahre Garantie",
      "Professional Manufacturing": "Professionelle Fertigung",
      "ARVOX is a Guangzhou source manufacturer for public address systems, conference systems and professional sound systems, built for distributors, system integrators and OEM/ODM partners.": "ARVOX ist ein Hersteller aus Guangzhou für Beschallungsanlagen, Konferenzsysteme und professionelle Soundsysteme, entwickelt für Distributoren, Systemintegratoren und OEM/ODM-Partner.",
      "Start OEM/ODM Project": "OEM/ODM-Projekt starten",
      "Explore Systems": "Systeme ansehen",
      "IP Network Conference System": "IP-Netzwerk-Konferenzsystem",
      "Full Range Public Address System": "Vollständige Beschallungsserie",
      "Years manufacturing experience": "Jahre Fertigungserfahrung",
      "Modern production base": "Moderne Produktionsbasis",
      "Countries served worldwide": "Länder weltweit betreut",
      "Product warranty": "Produktgarantie",
      "One manufacturer, three audio system lines": "Ein Hersteller, drei Audiosystemlinien",
      "Clear product architecture helps overseas buyers find the right category quickly.": "Eine klare Produktstruktur hilft internationalen Käufern, schnell die richtige Kategorie zu finden.",
      "View Power Amplifier": "Leistungsverstärker ansehen",
      "Manufacturing depth that supports long-term channel growth": "Fertigungstiefe für langfristiges Kanalwachstum",
      "OEM/ODM cooperation workflow": "OEM/ODM-Kooperationsablauf",
      "Quality control for international B2B buyers": "Qualitätskontrolle für internationale B2B-Käufer",
      "Build your next audio product line with ARVOX": "Bauen Sie Ihre nächste Audioproduktlinie mit ARVOX",
      "Open in OpenStreetMap": "In OpenStreetMap öffnen",
      "Name": "Name",
      "Email": "E-Mail",
      "Country": "Land",
      "Company Type": "Unternehmenstyp",
      "Tell us your product requirement": "Beschreiben Sie Ihren Produktbedarf",
      "Submit Inquiry": "Anfrage senden",
      "CONTACT ARVOX": "ARVOX KONTAKTIEREN",
      "Build your next audio project with a source manufacturer": "Ihr nächstes Audioprojekt mit einem Hersteller umsetzen",
      "Sales Support": "Vertriebsunterstützung",
      "Talk to ARVOX": "Mit ARVOX sprechen",
      "Company Information": "Unternehmensinformationen",
      "Address": "Adresse",
      "Product Lines": "Produktlinien",
      "Quick Inquiry": "Schnellanfrage",
      "Request a quote": "Angebot anfordern",
      "Phone / WhatsApp": "Telefon / WhatsApp",
      "Product Requirement": "Produktbedarf",
      "Message": "Nachricht",
      "Visit Our Office": "Besuchen Sie unser Büro",
      "Find ARVOX in Guangzhou, China": "ARVOX in Guangzhou, China finden"
    },
    ar: {
      "Home": "الرئيسية",
      "Products": "المنتجات",
      "Solutions": "الحلول",
      "OEM/ODM": "OEM/ODM",
      "About": "من نحن",
      "Contact": "اتصل بنا",
      "Form": "النموذج",
      "Language": "اللغة",
      "Get a Quote": "اطلب عرض سعر",
      "Email Us": "راسلنا",
      "Product Center": "مركز المنتجات",
      "Choose ARVOX systems by product line": "اختر أنظمة ARVOX حسب خط المنتج",
      "Fast access for distributors, project buyers and OEM/ODM partners sourcing complete audio systems.": "وصول سريع للموزعين ومشتري المشاريع وشركاء OEM/ODM الباحثين عن أنظمة صوتية متكاملة.",
      "20+ Years": "أكثر من 20 سنة",
      "98 Countries": "98 دولة",
      "Public Address System": "نظام النداء العام",
      "PA amplifier, IP broadcast, voice alarm, BGM": "مضخم PA، بث IP، إنذار صوتي، موسيقى خلفية",
      "Conference System": "نظام المؤتمرات",
      "Wired, wireless, Dante, interpretation, voting": "سلكي، لاسلكي، Dante، ترجمة، تصويت",
      "Professional Sound System": "نظام صوت احترافي",
      "Speaker, line array, DSP amplifier, processor": "سماعات، Line Array، مضخم DSP، معالج",
      "OEM/ODM Audio": "صوت OEM/ODM",
      "Private label, enclosure, firmware and packing": "علامة خاصة، هيكل، برنامج ثابت وتغليف",
      "Application Solutions": "حلول التطبيقات",
      "Match audio systems to local project scenarios": "مطابقة أنظمة الصوت مع سيناريوهات المشاريع",
      "Organized for overseas engineering buyers who need fast browsing and clear solution paths.": "مصمم للمشترين الهندسيين الدوليين الذين يحتاجون إلى تصفح سريع ومسارات حلول واضحة.",
      "Airport & Station": "المطار والمحطة",
      "School & Campus": "المدرسة والحرم",
      "Hotel & Convention": "الفندق والمؤتمرات",
      "Commercial Building": "مبنى تجاري",
      "Conference Room": "غرفة اجتماعات",
      "OEM/ODM Project": "مشروع OEM/ODM",
      "Factory direct": "مباشر من المصنع",
      "OEM/ODM support": "دعم OEM/ODM",
      "2-year warranty": "ضمان سنتين",
      "Professional Manufacturing": "تصنيع احترافي",
      "ARVOX is a Guangzhou source manufacturer for public address systems, conference systems and professional sound systems, built for distributors, system integrators and OEM/ODM partners.": "ARVOX شركة تصنيع أصلية في قوانغتشو لأنظمة النداء العام والمؤتمرات والصوت الاحترافي، مخصصة للموزعين ومتكاملي الأنظمة وشركاء OEM/ODM.",
      "Start OEM/ODM Project": "ابدأ مشروع OEM/ODM",
      "Explore Systems": "استكشف الأنظمة",
      "IP Network Conference System": "نظام مؤتمرات شبكة IP",
      "Full Range Public Address System": "مجموعة كاملة لأنظمة النداء العام",
      "Years manufacturing experience": "سنوات خبرة في التصنيع",
      "Modern production base": "قاعدة إنتاج حديثة",
      "Countries served worldwide": "دول نخدمها عالميًا",
      "Product warranty": "ضمان المنتج",
      "One manufacturer, three audio system lines": "مصنع واحد، ثلاثة خطوط أنظمة صوتية",
      "Clear product architecture helps overseas buyers find the right category quickly.": "هيكل المنتجات الواضح يساعد المشترين الدوليين على الوصول للفئة المناسبة بسرعة.",
      "View Power Amplifier": "عرض مضخم القدرة",
      "Manufacturing depth that supports long-term channel growth": "قدرة تصنيع تدعم نمو القنوات على المدى الطويل",
      "OEM/ODM cooperation workflow": "مسار تعاون OEM/ODM",
      "Quality control for international B2B buyers": "مراقبة الجودة للمشترين B2B الدوليين",
      "Build your next audio product line with ARVOX": "ابن خط منتجاتك الصوتية التالي مع ARVOX",
      "Open in OpenStreetMap": "افتح في OpenStreetMap",
      "Name": "الاسم",
      "Email": "البريد الإلكتروني",
      "Country": "الدولة",
      "Company Type": "نوع الشركة",
      "Tell us your product requirement": "أخبرنا بمتطلبات المنتج",
      "Submit Inquiry": "إرسال الاستفسار",
      "CONTACT ARVOX": "اتصل بـ ARVOX",
      "Build your next audio project with a source manufacturer": "نفذ مشروعك الصوتي التالي مع مصنع أصلي",
      "Sales Support": "دعم المبيعات",
      "Talk to ARVOX": "تحدث إلى ARVOX",
      "Company Information": "معلومات الشركة",
      "Address": "العنوان",
      "Product Lines": "خطوط المنتجات",
      "Quick Inquiry": "استفسار سريع",
      "Request a quote": "اطلب عرض سعر",
      "Phone / WhatsApp": "الهاتف / واتساب",
      "Product Requirement": "متطلبات المنتج",
      "Message": "الرسالة",
      "Visit Our Office": "زر مكتبنا",
      "Find ARVOX in Guangzhou, China": "اعثر على ARVOX في قوانغتشو، الصين"
    }
  };

  Object.assign(dictionaries.vi, {
    "GLOBAL B2B INQUIRY": "YÊU CẦU B2B TOÀN CẦU",
    "Tell us your audio system requirement": "Cho chúng tôi biết nhu cầu hệ thống âm thanh",
    "Submit your project details and ARVOX will help match public address, conference or professional sound system products for your market.": "Gửi chi tiết dự án, ARVOX sẽ hỗ trợ chọn hệ thống phát thanh, hội nghị hoặc âm thanh chuyên nghiệp phù hợp với thị trường của bạn.",
    "Inquiry Form": "Biểu mẫu yêu cầu",
    "Request quotation": "Yêu cầu báo giá",
    "Required fields are marked with *. We usually reply within one business day.": "Các trường bắt buộc được đánh dấu *. Chúng tôi thường phản hồi trong một ngày làm việc.",
    "Your full name": "Họ tên của bạn",
    "name@company.com": "name@company.com",
    "Company Name": "Tên công ty",
    "Country / Region": "Quốc gia / Khu vực",
    "Select product interest": "Chọn sản phẩm quan tâm",
    "Tell us your project type, quantity, timeline or customization request.": "Cho chúng tôi biết loại dự án, số lượng, thời gian hoặc yêu cầu tùy chỉnh.",
    "Spam protected": "Chống thư rác",
    "Honeypot enabled. Add Turnstile, reCAPTCHA or hCaptcha before production if needed.": "Đã bật honeypot. Có thể thêm Turnstile, reCAPTCHA hoặc hCaptcha khi đưa vào vận hành.",
    "ARVOX PRODUCT CENTER": "TRUNG TÂM SẢN PHẨM ARVOX",
    "Audio system categories built for project buyers": "Danh mục hệ thống âm thanh cho người mua dự án",
    "Category": "Danh mục",
    "Product Lines": "Dòng sản phẩm",
    "Browse by complete system, not scattered equipment": "Duyệt theo hệ thống hoàn chỉnh, không theo thiết bị rời",
    "Request product catalog": "Yêu cầu catalog sản phẩm",
    "Need a product line for your market?": "Bạn cần dòng sản phẩm cho thị trường của mình?",
    "Target product": "Sản phẩm mục tiêu"
  });

  Object.assign(dictionaries.fr, {
    "GLOBAL B2B INQUIRY": "DEMANDE B2B INTERNATIONALE",
    "Tell us your audio system requirement": "Indiquez votre besoin en système audio",
    "Submit your project details and ARVOX will help match public address, conference or professional sound system products for your market.": "Envoyez les détails de votre projet et ARVOX vous aidera à sélectionner des produits de sonorisation, conférence ou audio professionnel adaptés à votre marché.",
    "Inquiry Form": "Formulaire de demande",
    "Request quotation": "Demander un devis",
    "Required fields are marked with *. We usually reply within one business day.": "Les champs obligatoires sont marqués d'un *. Nous répondons généralement sous un jour ouvrable.",
    "Your full name": "Votre nom complet",
    "name@company.com": "name@company.com",
    "Company Name": "Nom de l'entreprise",
    "Country / Region": "Pays / Région",
    "Select product interest": "Sélectionner le produit souhaité",
    "Tell us your project type, quantity, timeline or customization request.": "Indiquez le type de projet, la quantité, le délai ou la demande de personnalisation.",
    "Spam protected": "Protection anti-spam",
    "Honeypot enabled. Add Turnstile, reCAPTCHA or hCaptcha before production if needed.": "Honeypot activé. Ajoutez Turnstile, reCAPTCHA ou hCaptcha avant la mise en production si nécessaire.",
    "ARVOX PRODUCT CENTER": "CENTRE PRODUITS ARVOX",
    "Audio system categories built for project buyers": "Catégories de systèmes audio conçues pour les acheteurs de projets",
    "Category": "Catégorie",
    "Product Lines": "Gammes de produits",
    "Browse by complete system, not scattered equipment": "Parcourir par système complet, pas par équipement isolé",
    "Request product catalog": "Demander le catalogue produit",
    "Need a product line for your market?": "Besoin d'une gamme produit pour votre marché ?",
    "Target product": "Produit cible"
  });

  Object.assign(dictionaries.ru, {
    "GLOBAL B2B INQUIRY": "МЕЖДУНАРОДНЫЙ B2B ЗАПРОС",
    "Tell us your audio system requirement": "Расскажите о требованиях к аудиосистеме",
    "Submit your project details and ARVOX will help match public address, conference or professional sound system products for your market.": "Отправьте данные проекта, и ARVOX поможет подобрать системы оповещения, конференц-системы или профессиональное аудио для вашего рынка.",
    "Inquiry Form": "Форма запроса",
    "Request quotation": "Запросить предложение",
    "Required fields are marked with *. We usually reply within one business day.": "Обязательные поля отмечены *. Обычно мы отвечаем в течение одного рабочего дня.",
    "Your full name": "Ваше полное имя",
    "name@company.com": "name@company.com",
    "Company Name": "Название компании",
    "Country / Region": "Страна / регион",
    "Select product interest": "Выберите интересующий продукт",
    "Tell us your project type, quantity, timeline or customization request.": "Укажите тип проекта, количество, сроки или запрос на кастомизацию.",
    "Spam protected": "Защита от спама",
    "Honeypot enabled. Add Turnstile, reCAPTCHA or hCaptcha before production if needed.": "Honeypot включен. При необходимости добавьте Turnstile, reCAPTCHA или hCaptcha перед запуском.",
    "ARVOX PRODUCT CENTER": "ЦЕНТР ПРОДУКТОВ ARVOX",
    "Audio system categories built for project buyers": "Категории аудиосистем для проектных покупателей",
    "Category": "Категория",
    "Product Lines": "Линейки продуктов",
    "Browse by complete system, not scattered equipment": "Просмотр по комплексным системам, а не отдельному оборудованию",
    "Request product catalog": "Запросить каталог продукции",
    "Need a product line for your market?": "Нужна продуктовая линейка для вашего рынка?",
    "Target product": "Целевой продукт"
  });

  Object.assign(dictionaries.de, {
    "GLOBAL B2B INQUIRY": "GLOBALE B2B-ANFRAGE",
    "Tell us your audio system requirement": "Teilen Sie uns Ihren Bedarf an Audiosystemen mit",
    "Submit your project details and ARVOX will help match public address, conference or professional sound system products for your market.": "Senden Sie Ihre Projektdetails und ARVOX hilft bei der Auswahl passender Beschallungs-, Konferenz- oder professioneller Audiosysteme für Ihren Markt.",
    "Inquiry Form": "Anfrageformular",
    "Request quotation": "Angebot anfragen",
    "Required fields are marked with *. We usually reply within one business day.": "Pflichtfelder sind mit * gekennzeichnet. Wir antworten normalerweise innerhalb eines Werktages.",
    "Your full name": "Ihr vollständiger Name",
    "name@company.com": "name@company.com",
    "Company Name": "Firmenname",
    "Country / Region": "Land / Region",
    "Select product interest": "Produktinteresse auswählen",
    "Tell us your project type, quantity, timeline or customization request.": "Nennen Sie Projekttyp, Menge, Zeitplan oder Anpassungswunsch.",
    "Spam protected": "Spamgeschützt",
    "Honeypot enabled. Add Turnstile, reCAPTCHA or hCaptcha before production if needed.": "Honeypot aktiviert. Fügen Sie bei Bedarf vor dem Livegang Turnstile, reCAPTCHA oder hCaptcha hinzu.",
    "ARVOX PRODUCT CENTER": "ARVOX PRODUKTZENTRUM",
    "Audio system categories built for project buyers": "Audiosystem-Kategorien für Projektkäufer",
    "Category": "Kategorie",
    "Product Lines": "Produktlinien",
    "Browse by complete system, not scattered equipment": "Nach kompletten Systemen statt Einzelgeräten suchen",
    "Request product catalog": "Produktkatalog anfordern",
    "Need a product line for your market?": "Benötigen Sie eine Produktlinie für Ihren Markt?",
    "Target product": "Zielprodukt"
  });

  Object.assign(dictionaries.ar, {
    "GLOBAL B2B INQUIRY": "استفسار B2B عالمي",
    "Tell us your audio system requirement": "أخبرنا بمتطلبات نظام الصوت",
    "Submit your project details and ARVOX will help match public address, conference or professional sound system products for your market.": "أرسل تفاصيل مشروعك وسيساعدك ARVOX في اختيار منتجات النداء العام أو المؤتمرات أو الصوت الاحترافي المناسبة لسوقك.",
    "Inquiry Form": "نموذج الاستفسار",
    "Request quotation": "طلب عرض سعر",
    "Required fields are marked with *. We usually reply within one business day.": "الحقول المطلوبة مميزة بعلامة *. نرد عادة خلال يوم عمل واحد.",
    "Your full name": "اسمك الكامل",
    "name@company.com": "name@company.com",
    "Company Name": "اسم الشركة",
    "Country / Region": "الدولة / المنطقة",
    "Select product interest": "اختر المنتج المطلوب",
    "Tell us your project type, quantity, timeline or customization request.": "أخبرنا بنوع المشروع والكمية والجدول الزمني أو طلب التخصيص.",
    "Spam protected": "محمي من الرسائل المزعجة",
    "Honeypot enabled. Add Turnstile, reCAPTCHA or hCaptcha before production if needed.": "تم تفعيل Honeypot. يمكن إضافة Turnstile أو reCAPTCHA أو hCaptcha قبل الإطلاق عند الحاجة.",
    "ARVOX PRODUCT CENTER": "مركز منتجات ARVOX",
    "Audio system categories built for project buyers": "فئات أنظمة صوتية مصممة لمشتري المشاريع",
    "Category": "الفئة",
    "Product Lines": "خطوط المنتجات",
    "Browse by complete system, not scattered equipment": "تصفح حسب النظام الكامل وليس المعدات المتفرقة",
    "Request product catalog": "طلب كتالوج المنتجات",
    "Need a product line for your market?": "هل تحتاج إلى خط منتجات لسوقك؟",
    "Target product": "المنتج المستهدف"
  });

  const originals = new WeakMap();

  function remember(node, attr) {
    const map = originals.get(node) || {};
    if (!map[attr]) map[attr] = node[attr];
    originals.set(node, map);
    return map[attr];
  }

  function translateValue(value, dict) {
    const normalized = value.replace(/\s+/g, " ").trim();
    return dict[normalized] || value;
  }

  function translateTextNodes(root, dict) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || ["SCRIPT", "STYLE", "TEXTAREA", "OPTION"].includes(parent.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const original = remember(node, "nodeValue");
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      const translated = translateValue(original, dict);
      node.nodeValue = leading + translated.trim() + trailing;
    });
  }

  function translateAttributes(root, dict) {
    root.querySelectorAll("[placeholder], [aria-label], [title], [alt]").forEach((node) => {
      ["placeholder", "ariaLabel", "title", "alt"].forEach((attr) => {
        if (!(attr in node) || !node[attr]) return;
        const original = remember(node, attr);
        node[attr] = translateValue(original, dict);
      });
    });
  }

  function translateOptions(root, dict) {
    root.querySelectorAll("select:not([data-language-select]) option").forEach((node) => {
      const original = remember(node, "textContent");
      node.textContent = translateValue(original, dict);
    });
  }

  function syncSelectors(language) {
    document.querySelectorAll("[data-language-select], #home-language").forEach((select) => {
      select.value = language;
    });
  }

  function applyLanguage(language) {
    const dict = dictionaries[language] || {};
    document.documentElement.lang = language || "en";
    document.documentElement.dir = rtlLanguages.has(language) ? "rtl" : "ltr";

    translateTextNodes(document.body, dict);
    translateAttributes(document.body, dict);
    translateOptions(document.body, dict);
    localStorage.setItem(STORAGE_KEY, language);

    syncSelectors(language);
  }

  function init() {
    const savedLanguage = localStorage.getItem(STORAGE_KEY) || "en";
    document.querySelectorAll("[data-language-select], #home-language").forEach((select) => {
      select.addEventListener("change", () => applyLanguage(select.value));
    });
    if (dictionaries[savedLanguage]) applyLanguage(savedLanguage);
  }

  window.ARVOX_I18N = { applyLanguage };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
