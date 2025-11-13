 const toggleBtn = document.getElementById("chatbot-toggle");
  const chatbot = document.getElementById("chatbot-container");
  const messages = document.getElementById("chatbot-messages");
  const input = document.getElementById("chatbot-text");

  toggleBtn.addEventListener("click", toggleChatbot);
  input.addEventListener("keypress", e => { if (e.key === "Enter") sendMessage(); });

  function toggleChatbot() {
    chatbot.style.display = chatbot.style.display === "flex" ? "none" : "flex";
  }

  function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = "message " + sender;
    msg.innerHTML = text; // يسمح باستخدام HTML منسق
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function autoFill(question) {
    input.value = question;
    sendMessage();
  }

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";

    setTimeout(() => {
      const reply = getBotReply(text.toLowerCase());
      addMessage(reply, "bot");
    }, 600);
  }

  function getBotReply(text) {
    // ✅ Questions générales
    if (text.includes("qu'est-ce") || text.includes("novalia")) 
      return "🏢 <b>Novalia Center</b> est un hub économique urbain innovant à Tanger, combinant commerce, santé, innovation et culture.";
    if (text.includes("où est situé") || text.includes("localisation")) 
      return "📍 Le projet est situé <b>au cœur de Tanger</b>, dans une zone stratégique et accessible.";
    if (text.includes("horaire") || text.includes("ouverture")) 
      return "🕒 Horaires d'ouverture : <br>• Lundi - Samedi : 9h00 - 21h00<br>• Dimanche : 10h00 - 18h00";
    if (text.includes("parking")) 
      return "🚗 Oui, <b>parking moderne et sécurisé</b> disponible (souterrain + extérieur).";

    // ✅ Locaux commerciaux
    if (text.includes("locaux") || text.includes("surface")) 
      return "🏢 Locaux disponibles : <br>• Surfaces : 10m² à 150m²<br>• Usage : commercial & professionnel<br>• Plusieurs étages disponibles.";
    if (text.includes("prix") || text.includes("vente") || text.includes("location")) 
      return "💰 Les prix varient selon surface et étage :<br>• Location : à partir de 1500 MAD/mois<br>• Vente : prix sur demande.";
    if (text.includes("réservation")) 
      return "📝 Conditions de réservation : acompte de 10% du montant total.";
    if (text.includes("paiement") || text.includes("crédit")) 
      return "💳 Modalités de paiement :<br>• Comptant<br>• Crédit bancaire<br>• Échéancier flexible.";
    if (text.includes("aménagement")) 
      return "🔧 L’aménagement est à la charge de l'acquéreur/locataire.";
    if (text.includes("équipés") || text.includes("électricité") || text.includes("clim")) 
      return "⚡ Tous les locaux sont raccordés : électricité, eau et climatisation.";

    // ✅ Pôle médical
    if (text.includes("médical") || text.includes("cabinet")) 
      return "🏥 Pôle médical :<br>• Cabinets de 60 m², 80 m²…<br>• Entrée indépendante<br>• Ascenseurs adaptés patients/matériel<br>• Parkings réservés.";

    // ✅ Coworking & pépinière
    if (text.includes("coworking")) 
      return "💻 Espace coworking disponible :<br>• Abonnement journée, mois, année<br>• Salles de réunion incluses<br>• Internet haut débit fourni.";
    
    // ✅ Loisirs & culture
    if (text.includes("atelier") || text.includes("artistique")) 
      return "🎨 Ateliers artistiques prévus : musique, peinture, théâtre.";
    if (text.includes("événement") || text.includes("culturel")) 
      return "🎭 Oui, des <b>événements culturels et expositions</b> seront organisés régulièrement.";
    if (text.includes("kids") || text.includes("enfant") || text.includes("garderie")) 
      return "👶 Un espace <b>Novalia Kids</b> et garderie disponibles.";
    if (text.includes("privé") || text.includes("conférence")) 
      return "📢 L'espace peut être loué pour conférences et événements privés.";

    // ✅ Services & facilités
    if (text.includes("restaurant") || text.includes("food")) 
      return "🍽️ Un <b>food court</b> et plusieurs restaurants sur place.";
    if (text.includes("mobilité réduite")) 
      return "♿ Accessible aux personnes à mobilité réduite (ascenseurs, rampes).";
    if (text.includes("wifi")) 
      return "📶 Wi-Fi gratuit dans les espaces publics.";

    // ✅ Visites & contact
    if (text.includes("visite") || text.includes("visiter")) 
      return "👀 Pour visiter un local : prenez rendez-vous avec un conseiller.";
    if (text.includes("rendez-vous")) 
      return "📅 Contactez-nous pour fixer un rendez-vous personnalisé.";
    if (text.includes("document")) 
      return "📂 Documents nécessaires : CIN + justificatif de revenu.";
    if (text.includes("coordonnée") || text.includes("rappel")) 
      return "📞 Laissez vos coordonnées et nous vous rappellerons rapidement.";

    // ✅ Défaut
    return "🤖 Je peux répondre sur :<br>🏢 Locaux<br>🏥 Médical<br>💻 Coworking<br>🎭 Loisirs<br>🍽️ Services<br>👀 Visites.<br>Essayez une question 😉";
  }


   window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    header.classList.toggle("scrolled", window.scrollY > 50);
  });



   // ترجمة النصوص
    const translations = {
      fr: {
        "language": "Français",
        "language_fr": "Français",
        "language_en": "English",
        "language_ar": "العربية",
        "menu.home": "Accueil",
        "menu.about": "À propos",
        "menu.plans": "Plans & Disponibilités",
        "menu.poles": "Les pôles",
        "poles.commerce": "Commerces & Restauration",
        "poles.medical": "Pôle Médical",
        "poles.coworking": "Coworking & Pépinière",
        "poles.cultural": "Espaces Culturels & Artistiques",
        "poles.leisure": "Loisirs",
        "poles.kids": "Enfants & Novalia Kids",
        "poles.outlet": "Outlet / Braderie",
        "poles.food": "Food Court",
        "menu.events": "Événements & Galerie",
        "menu.investors": "Investisseurs",
        "hero.title": "NOVALIA CENTER — Au cœur de Tanger",
        "hero.description": "Novalia Center est un hub économique urbain innovant, réunissant commerces, santé, coworking, culture et loisirs en un seul lieu. Conçu pour soutenir l’économie locale, il valorise le commerce de proximité, crée des opportunités pour les entrepreneurs et offre un espace moderne et dynamique pour les habitants de la ville.",
        "hero.contact": "Contactez-nous",
        "hero.discover": "Découvrir le projet",
        "about.title": "À propos de Novalia Center",
        "about.description": "Novalia Center est un marché moderne qui propose des magasins commerciaux à la vente et à la location. Il contient environ 200 magasins, avec des superficies allant de 10m² à 150m². C’est un espace idéal pour investir, travailler et développer vos activités au cœur de Tanger. Conçu pour soutenir l’économie locale, il valorise le commerce de proximité, crée des opportunités pour les entrepreneurs et offre un espace moderne et dynamique pour les habitants de la ville.",
        "project.title": "Notre projet",
        "project.section1.title": "1. Introduction",
        "project.section1.content": "Novalia Center est un hub économique urbain de nouvelle génération, pensé pour rapprocher le commerce, la santé, l’innovation et la culture au cœur de la ville.<br>Plus qu’un simple bâtiment, c’est un espace de vie et d’opportunités, conçu pour soutenir l’économie locale et offrir un cadre moderne aux entrepreneurs, aux professionnels et aux familles.",
        "project.section2.title": "2. Vision et Mission",
        "project.section2.vision_label": "Notre vision :",
        "project.section2.vision": "créer un réseau de centres urbains qui dynamisent les quartiers, valorisent les commerces de proximité et favorisent l’innovation.",
        "project.section2.mission_label": "Notre mission :",
        "project.section2.mission": "offrir un espace moderne, fonctionnel et accessible, réunissant en un seul lieu des activités commerciales, médicales, professionnelles, culturelles et de loisirs.",
        "project.section3.title": "3. Un projet innovant",
        "project.section3.content": "Né initialement sous le nom SHOP'ART, le projet a évolué pour devenir Novalia Center afin de mieux refléter son ambition :<br>• Allier commerce et art, en intégrant des espaces culturels et artistiques.<br>• Favoriser la complémentarité entre les pôles : médical, coworking, événementiel, loisirs, restauration.<br>• Créer une nouvelle dynamique économique et sociale au service des habitants et des entrepreneurs.",
        "project.section4.title": "4. Novalia en chiffres",
        "project.section4.content": "10 000 m² bruts, dont 6 000 m² nets commercialisables.<br>Plus de 150 locaux de 12 à 80 m².<br>Des pôles dédiés : commerce, santé, coworking, événements, loisirs enfants, food court, outlet.<br>Un projet pensé pour générer des centaines d’emplois directs et indirects.",
        "project.section5.title": "5. Ancrage territorial",
        "project.section5.content": "Novalia Center s'inscrit dans une logique de proximity et d'inclusion :<br>• Mettre en valeur les acteurs locaux (médecins, commerçants, artisans, entrepreneurs).<br>• Encourager l’installation de TPE et PME dans un environnement moderne et attractif.<br>• Soutenir la création d’emplois et la vitalité économique de la ville.",
        "news.title": "Actualités & Événements",
        "news.description": "Suivez l'actualité de Novalia Center et découvrez les événements qui rythment la vie du projet : avancement du chantier, portes ouvertes, rencontres professionnelles et animations culturelles.",
        "location.title": "Notre Localisation",
        "footer.contact": "Contact",
        "footer.address": "Tanger, Maroc",
        "footer.links": "Liens rapides",
        "footer.follow": "Suivez-nous",
        "footer.rights": "Tous droits réservés."
      },
      en: {
        "language": "English",
        "language_fr": "French",
        "language_en": "English",
        "language_ar": "Arabic",
        "menu.home": "Home",
        "menu.about": "About",
        "menu.plans": "Plans & Availability",
        "menu.poles": "The Poles",
        "poles.commerce": "Commerce & Restaurants",
        "poles.medical": "Medical Pole",
        "poles.coworking": "Coworking & Incubator",
        "poles.cultural": "Cultural & Artistic Spaces",
        "poles.leisure": "Leisure",
        "poles.kids": "Children & Novalia Kids",
        "poles.outlet": "Outlet / Sale",
        "poles.food": "Food Court",
        "menu.events": "Events & Gallery",
        "menu.investors": "Investors",
        "hero.title": "NOVALIA CENTER — In the heart of Tangier",
        "hero.description": "Novalia Center is an innovative urban economic hub, bringing together commerce, healthcare, coworking, culture and leisure in one place. Designed to support the local economy, it promotes neighborhood commerce, creates opportunities for entrepreneurs and offers a modern and dynamic space for the city's residents.",
        "hero.contact": "Contact us",
        "hero.discover": "Discover the project",
        "about.title": "About Novalia Center",
        "about.description": "Novalia Center is a modern market offering commercial premises for sale and rent. It contains around 200 shops, with areas ranging from 10m² to 150m². It's the ideal space to invest, work and develop your activities in the heart of Tangier. Designed to support the local economy, it promotes neighborhood commerce, creates opportunities for entrepreneurs and offers a modern and dynamic space for the city's residents.",
        "project.title": "Our project",
        "project.section1.title": "1. Introduction",
        "project.section1.content": "Novalia Center is a next-generation urban economic hub, designed to bring commerce, healthcare, innovation and culture to the heart of the city.<br>More than just a building, it's a living space full of opportunities, designed to support the local economy and provide a modern framework for entrepreneurs, professionals and families.",
        "project.section2.title": "2. Vision and Mission",
        "project.section2.vision_label": "Our vision:",
        "project.section2.vision": "create a network of urban centers that energize neighborhoods, promote local businesses and foster innovation.",
        "project.section2.mission_label": "Our mission:",
        "project.section2.mission": "to provide a modern, functional and accessible space, bringing together commercial, medical, professional, cultural and leisure activities in one place.",
        "project.section3.title": "3. An innovative project",
        "project.section3.content": "Initially born under the name SHOP'ART, the project evolved to become Novalia Center to better reflect its ambition:<br>• Combine commerce and art by integrating cultural and artistic spaces.<br>• Promote complementarity between the poles: medical, coworking, events, leisure, catering.<br>• Create a new economic and social dynamic for the benefit of residents and entrepreneurs.",
        "project.section4.title": "4. Novalia in figures",
        "project.section4.content": "10,000 m² gross, including 6,000 m² net marketable.<br>Over 150 premises from 12 to 80 m².<br>Dedicated poles: commerce, healthcare, coworking, events, children's leisure, food court, outlet.<br>A project designed to generate hundreds of direct and indirect jobs.",
        "project.section5.title": "5. Territorial anchoring",
        "project.section5.content": "Novalia Center is part of a logic of proximity and inclusion:<br>• Highlight local players (doctors, merchants, artisans, entrepreneurs).<br>• Encourage the establishment of small and medium-sized businesses in a modern, attractive environment.<br>• Support job creation and the city's economic vitality.",
        "news.title": "News & Events",
        "news.description": "Follow the latest news from Novalia Center and discover the events that punctuate the life of the project: construction progress, open days, professional meetings and cultural events.",
        "location.title": "Our Location",
        "footer.contact": "Contact",
        "footer.address": "Tangier, Morocco",
        "footer.links": "Quick links",
        "footer.follow": "Follow us",
        "footer.rights": "All rights reserved."
      },
      ar: {
        "language": "العربية",
        "language_fr": "الفرنسية",
        "language_en": "الإنجليزية",
        "language_ar": "العربية",
        "menu.home": "الرئيسية",
        "menu.about": "من نحن",
        "menu.plans": "المخططات والتوفر",
        "menu.poles": "الأقطاب",
        "poles.commerce": "التجارة والمطاعم",
        "poles.medical": "القطب الطبي",
        "poles.coworking": "المساحات المشتركة وحضانة الأعمال",
        "poles.cultural": "المساحات الثقافية والفنية",
        "poles.leisure": "الترفيه",
        "poles.kids": "الأطفال ونوفاليا كيدز",
        "poles.outlet": "التخفيضات/التصفيات",
        "poles.food": "ساحة الطعام",
        "menu.events": "الفعاليات والمعرض",
        "menu.investors": "المستثمرون",
        "hero.title": "نوفاليا سنتر - في قلب طنجة",
        "hero.description": "نوفاليا سنتر هو مركز اقتصادي حضري مبتكر، يجمع بين التجارة والرعاية الصحية ومساحات العمل المشتركة والثقافة والترفيه في مكان واحد. صمم لدعم الاقتصاد المحلي، يعزز التجارة المحلية، ويخلق فرصًا للرواد الأعمال ويوفر مساحة عصرية وديناميكية لسكان المدينة.",
        "hero.contact": "اتصل بنا",
        "hero.discover": "اكتشف المشروع",
        "about.title": "عن نوفاليا سنتر",
        "about.description": "نوفاليا سنتر هو سوق حديث يقدم محلات تجارية للبيع والإيجار. يحتوي على حوالي 200 محل، بمساحات تتراوح من 10م² إلى 150م². إنه المكان المثالي للاستثمار والعمل وتطوير أنشطتك في قلب طنجة. صمم لدعم الاقتصاد المحلي، يعزز التجارة المحلية، ويخلق فرصًا للرواد الأعمال ويوفر مساحة عصرية وديناميكية لسكان المدينة.",
        "project.title": "مشروعنا",
        "project.section1.title": "1. مقدمة",
        "project.section1.content": "نوفاليا سنتر هو مركز اقتصادي حضري من الجيل الجديد، صمم لتقريب التجارة والصحة والابتكار والثقافة إلى قلب المدينة.<br>أكثر من مجرد مبنى، إنه فضاء للحياة والفرص، صمم لدعم الاقتصاد المحلي وتوفير إطار عصري للرواد الأعمال والمهنيين والعائلات.",
        "project.section2.title": "2. الرؤية والرسالة",
        "project.section2.vision_label": "رؤيتنا:",
        "project.section2.vision": "إنشاء شبكة من المراكز الحضرية التي تنشط الأحياء، وتعزز التجارة المحلية وتشجع الابتكار.",
        "project.section2.mission_label": "رسالتنا:",
        "project.section2.mission": "توفير مساحة عصرية ووظيفية يسهل الوصول إليها، تجمع في مكان واحد بين الأنشطة التجارية والطبية والمهنية والثقافية والترفيهية.",
        "project.section3.title": "3. مشروع مبتكر",
        "project.section3.content": "ولد المشروع في البداية تحت اسم SHOP'ART، ثم تطور ليصبح نوفاليا سنتر ليعكس طموحه بشكل أفضل:<br>• الجمع بين التجارة والفن، من خلال دمج المساحات الثقافية والفنية.<br>• تعزيز التكامل بين الأقطاب: الطبية، ومساحات العمل المشتركة، والفعاليات، والترفيه، والمطاعم.<br>• خلق ديناميكية اقتصادية واجتماعية جديدة لخدمة السكان والرواد الأعمال.",
        "project.section4.title": "4. نوفاليا في أرقام",
        "project.section4.content": "10000 م² إجمالي، منها 6000 م² صافية قابلة للتسويق.<br>أكثر من 150 وحدة من 12 إلى 80 م².<br>أقطاب مخصصة: التجارة، الصحة، مساحات العمل المشتركة، الفعاليات، ترفيه الأطفال، ساحة الطعام، التخفيضات.<br>مشروع مصمم لتوليد مئات الوظائف المباشرة وغير المباشرة.",
        "project.section5.title": "5. الانتماء الترابي",
        "project.section5.content": "يندرج نوفاليا سنتر في إطار منطق القرب والشمولية:<br>• إبراز الفاعلين المحليين (الأطباء، التجار، الحرفيون، رواد الأعمال).<br>• تشجيع إقامة المؤسسات الصغيرة والمتوسطة في بيئة عصرية وجذابة.<br>• دعم خلق فرص العمل والح vitality الاقتصادية للمدينة.",
        "news.title": "الأخبار والفعاليات",
        "news.description": "تابع أخبار نوفاليا سنتر واكتشف الفعاليات التي تزين حياة المشروع: تقدم ورشة البناء، الأبواب المفتوحة، اللقاءات المهنية والأنشطة الثقافية.",
        "location.title": "موقعنا",
        "footer.contact": "اتصل",
        "footer.address": "طنجة، المغرب",
        "footer.links": "روابط سريعة",
        "footer.follow": "تابعنا",
        "footer.rights": "جميع الحقوق محفوظة."
      }
    };

    // تحديد اللغة الافتراضية
    let currentLang = 'fr';

    // وظيفة تغيير اللغة
    function changeLanguage(lang) {
      currentLang = lang;
      
      // تغيير سمة الاتجاه للغة العربية
      if (lang === 'ar') {
        document.body.setAttribute('dir', 'rtl');
      } else {
        document.body.removeAttribute('dir');
      }
      
      // تحديث جميع العناصر التي تحتوي على بيانات الترجمة
       document.querySelectorAll('[data-translate]').forEach(element => {
       const key = element.getAttribute('data-translate');
       if (translations[lang][key]) {
       if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
       element.value = translations[lang][key];
      } else {
       element.innerHTML = translations[lang][key];
      }
      }
      });
      
      document.querySelector('#languageButton img').src = flagImages[lang];
      document.getElementById('currentLanguage').textContent = translations[lang]['language'];
      
      // حفظ اللغة في التخزين المحلي
      localStorage.setItem('selectedLanguage', lang);
    }

    // تهيئة منتقي اللغة
    document.addEventListener('DOMContentLoaded', function() {
      const languageButton = document.getElementById('languageButton');
      const languageOptions = document.getElementById('languageOptions');
      
      // فتح/إغلاق قائمة اللغات
      languageButton.addEventListener('click', function(e) {
        e.stopPropagation();
        languageOptions.classList.toggle('show');
      });
      
      // اختيار لغة جديدة
      document.querySelectorAll('.language-option').forEach(option => {
        option.addEventListener('click', function() {
          const lang = this.getAttribute('data-lang');
          changeLanguage(lang);
          languageOptions.classList.remove('show');
        });
      });
      
      // إغلاق قائمة اللغات عند النقر خارجها
      document.addEventListener('click', function() {
        languageOptions.classList.remove('show');
      });
      
      // منع إغلاق القائمة عند النقر داخلها
      languageOptions.addEventListener('click', function(e) {
        e.stopPropagation();
      });
      
      // تحميل اللغة المحفوظة مسبقاً إذا وجدت
      const savedLanguage = localStorage.getItem('selectedLanguage');
      if (savedLanguage && translations[savedLanguage]) {
        changeLanguage(savedLanguage);
      }
    });

    // وظيفة الكشف عن العناصر عند التمرير
    const reveals = document.querySelectorAll('.reveal');
    function revealOnScroll() {
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 100;
        if (revealTop < windowHeight - revealPoint) {
          reveals[i].classList.add('active');
        }
      }
    }
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
