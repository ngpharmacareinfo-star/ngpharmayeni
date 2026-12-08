/**
 * Sitenin TÜM metinleri burada. Her metnin İngilizce (en) ve Türkçe (tr) hali var.
 * All site copy lives here, in English (en) and Turkish (tr).
 */
import gizemPhoto from "@/assets/gizem-tezel-temel.png.asset.json";
import nurbanuPhoto from "@/assets/nurbanu-demirturk-portre.jpg.asset.json";
import logoAsset from "@/assets/ng-logo.png.asset.json";
import labPhoto from "@/assets/lab-ar-ge-cosmetic.png.asset.json";

export type L = { en: string; tr: string };
const b = (en: string, tr: string): L => ({ en, tr });

export const site = {
  brand: "NG Pharma & Care",
  // Logonun yanındaki devam yazısı (her iki dilde aynı, yasal unvan)
  brandSuffix: b(
    "Ar-Ge İlaç Kozmetik Eğitim Danışmanlık A.Ş.",
    "Ar-Ge İlaç Kozmetik Eğitim Danışmanlık A.Ş.",
  ),
  tagline: b(
    "Science-driven solutions for health and care, built on trust and evidence.",
    "Güven ve kanıta dayalı, sağlık ve bakım için bilim odaklı çözümler.",
  ),
  formEmail: "ngpharmacareinfo@gmail.com",
  logo: logoAsset.url,
  heroImage: labPhoto.url,
  legalName: "NG Pharma Care Ar-Ge İlaç Kozmetik Eğitim Danışmanlık A.Ş.",
  contact: {
    email: "ngpharmacareinfo@gmail.com",
    addressNote: b(
      "We are located within the Ankara Technology Bridge Incubation Center.",
      "Ankara Teknoloji Köprüsü Kuluçka Merkezi bünyesinde yer almaktayız.",
    ),
    addressLines: [
      "İlkadım Mah., Yeşilvadi Cad. No: 41, İç Kapı No: 15",
      "06450 Çankaya / Ankara",
      "Türkiye",
    ],
  },
  nav: {
    home: b("Home", "Ana Sayfa"),
    about: b("About Us", "Hakkımızda"),
    services: b("Services", "Hizmetler"),
    contact: b("Contact", "İletişim"),
  },
  footer: {
    quickLinks: b("Quick Links", "Hızlı Bağlantılar"),
    contactInfo: b("Contact Info", "İletişim Bilgileri"),
    email: b("Email", "E-posta"),
    address: b("Address", "Adres"),
    rights: b("© 2026 NG Pharma Care Ar-Ge İlaç Kozmetik Eğitim Danışmanlık A.Ş. All rights reserved.", "© 2026 NG Pharma Care Ar-Ge İlaç Kozmetik Eğitim Danışmanlık A.Ş. Tüm hakları saklıdır."),
  },

  home: {
    heroTitle: b("Science-driven solutions for health & care", "Sağlık ve bakım için bilim odaklı çözümler"),
    heroImageAlt: b(
      "A researcher pipetting a sample in a pharmaceutical and cosmetics R&D laboratory",
      "Farmasötik ve kozmetik Ar-Ge laboratuvarında bir araştırmacının numune pipetlemesi",
    ),
    heroText: b(
      "Pharmaceutical and cosmetic R&D-focused solutions built on trust and evidence.",
      "Güven ve kanıta dayalı farmasötik ve kozmetik AR-GE odaklı çözümler.",
    ),
    heroPrimary: b("What We Do", "Ne Yapıyoruz"),
    heroSecondary: b("Contact Us", "Bize Ulaşın"),
    whatTitle: b("What We Do", "Ne Yapıyoruz"),
    whatText: b(
      "At NG Pharma & Care, we specialize in providing advanced solutions for both the pharmaceutical and cosmetic industries.",
      "NG Pharma & Care'de, hem farmasötik hem de kozmetik endüstrisi için gelişmiş çözümler sunma konusunda uzmanız.",
    ),
    allServices: b("All Services", "Tüm Hizmetler"),
    expertiseTitle: b("Expertise & Innovation", "Uzmanlık & İnovasyon"),
    expertiseText: [
      b(
        "We bring together academic knowledge and industry experience to develop science-driven solutions in pharmaceuticals and cosmetics. Our expertise spans nanotechnology, innovative drug delivery systems and formulation development.",
        "Akademik bilgi birikimimizi ve sektör deneyimimizi birleştirerek ilaç ve kozmetik alanlarında bilim temelli çözümler geliştiriyoruz. Nanoteknoloji, yenilikçi ilaç taşıyıcı sistemler ve formülasyon geliştirme çalışmalarımız uzmanlığımızın temelini oluşturuyor.",
      ),
      b(
        "Drawing on our scientific publications and completed projects, we support our partners from research and product development to project consulting and training, with an evidence-based approach focused on safety, efficacy and quality.",
        "Bilimsel yayınlarımızdan ve tamamladığımız projelerden edindiğimiz birikimle; araştırma ve ürün geliştirmeden proje danışmanlığına ve eğitime kadar iş ortaklarımıza destek sunuyoruz. Kanıta dayalı yaklaşımımızda güvenlilik, etkinlik ve kaliteyi merkeze alıyoruz.",
      ),
    ],
    expertiseButton: b("Discover Our Expertise", "Uzmanlığımızı Keşfedin"),
    stats: [
      { id: "experience", value: "10", label: b("Years of Experience", "Yıllık Deneyim") },
      { id: "publications", value: "10+", label: b("Scientific Publications", "Bilimsel Yayın") },
      { id: "projects", value: "15+", label: b("Completed Projects", "Tamamlanmış Proje") },
    ],
    fieldsTitle: b("Our Fields of Expertise", "Uzmanlık Alanlarımız"),
    fields: [
      { title: b("Pharmaceutical Development", "Farmasötik Geliştirme"), text: b("Innovative drug formulation and development services for various therapeutic areas.", "Çeşitli terapötik alanlar için yenilikçi ilaç formülasyonu ve geliştirme hizmetleri.") },
      { title: b("Cosmetic Science", "Kozmetik Bilimi"), text: b("Advanced cosmetic formulations combining science and beauty for optimal results.", "Optimal sonuçlar için bilim ve güzelliği birleştiren gelişmiş kozmetik formülasyonları.") },
    ],
    learnMore: b("Learn more →", "Daha fazla bilgi →"),
    ctaTitle: b("Ready to Transform Your Vision into Reality?", "Vizyonunuzu Gerçeğe Dönüştürmeye Hazır mısınız?"),
    ctaText: b("Partner with us to develop innovative solutions backed by scientific excellence.", "Bilimsel mükemmellikle desteklenen yenilikçi çözümler geliştirmek için bizimle ortaklık kurun."),
    ctaButton: b("Get in Touch", "İletişime Geç"),
  },

  about: {
    title: b("About Us", "Hakkımızda"),
    subtitle: b("Pioneering excellence in pharmaceutical and cosmetic innovation", "Farmasötik ve kozmetik inovasyonda öncü mükemmellik"),
    storyTitle: b("Our Story", "Hikayemiz"),
    story: [
      b(
        "NG Pharma & Care is a science-driven company providing innovative solutions in pharmaceutical and cosmetic research, development, and consulting.",
        "NG Pharma & Care, farmasötik ve kozmetik alanlarında bilim temelli araştırma, geliştirme ve danışmanlık çözümleri sunan bir şirkettir.",
      ),
      b(
        "Founded on strong academic foundations, we combine scientific expertise, regulatory awareness, and industry-oriented thinking to support our partners throughout the product development journey. Our work is guided by evidence-based approaches, quality standards, and a commitment to safety and efficacy.",
        "Güçlü akademik altyapımızı; sektör deneyimi, regülasyon bilgisi ve kalite odaklı yaklaşım ile birleştirerek, iş ortaklarımıza ürün geliştirme süreçlerinin her aşamasında destek oluyoruz. Çalışmalarımızda kanıta dayalı yöntemleri, güvenlik ve etkinlik kriterlerini merkeze alıyoruz.",
      ),
      b(
        "We collaborate with startups, established brands, and research-focused organizations, offering tailored solutions that address both technical and strategic needs. From early-stage concepts to advanced development processes, we aim to transform ideas into reliable, compliant, and effective products.",
        "Startup’lardan yerleşik markalara kadar farklı ölçeklerdeki iş ortaklarıyla çalışıyor; fikir aşamasından ileri geliştirme süreçlerine kadar ihtiyaca özel, sürdürülebilir çözümler üretiyoruz. Amacımız, bilimsel doğruluk ve regülasyonlara uyum çerçevesinde, güvenilir ve etkili ürünlerin hayata geçirilmesine katkı sağlamaktır.",
      ),
      b(
        "At NG Pharma & Care, we believe that science, trust, and precision are essential for sustainable growth in health and care industries.",
        "NG Pharma & Care olarak; bilim, güven ve titizlik ilkeleriyle sağlık ve bakım alanında uzun vadeli iş birlikleri kurmayı hedefliyoruz.",
      ),
    ],
    pillars: [
      { title: b("Our Mission", "Misyonumuz"), text: b("To develop science-driven pharmaceutical and cosmetic solutions that prioritize safety, efficacy, and quality, while building long-term, trust-based partnerships.", "Bilimsel kanıta dayalı, regülasyonlara uyumlu ve yüksek kalite standartlarında Ar-Ge ve ürün geliştirme çözümleri sunarak sağlık ve bakım alanında güvenilir bir iş ortağı olmaktır.") },
      { title: b("Our Vision", "Vizyonumuz"), text: b("To become a globally recognized R&D partner in pharmaceutical and cosmetic development, bridging academic expertise with industry needs.", "Akademik bilgi birikimini endüstriyel uygulamalarla birleştirerek, uluslararası ölçekte tercih edilen, yenilikçi ve sürdürülebilir çözümler üreten bir şirket olmaktır.") },
      { title: b("Our Values", "Değerlerimiz"), text: b("Scientific integrity, quality excellence, innovation, ethical responsibility, and collaborative partnership guide everything we do.", "Bilimsel dürüstlük, kalite mükemmelliği, inovasyon, etik sorumluluk ve işbirlikçi ortaklık yaptığımız her şeye rehberlik eder.") },
    ],
    drivesTitle: b("What Drives Us", "Bizi Neler Motive Ediyor"),
    drives: [
      { title: b("Scientific Excellence", "Bilimsel Mükemmellik"), text: b("Both founders are pharmacists with doctoral and postdoctoral research experience. We approach every project with academic rigor: evidence-based data, transparent methodology, and measurable results.", "Kurucularımızın her biri doktora ve doktora sonrası araştırma deneyimine sahip eczacıdır. Her projeye akademik titizlikle yaklaşıyoruz: kanıta dayalı veriler, şeffaf metodoloji ve ölçülebilir sonuçlar.") },
      { title: b("Bridging Academia and Industry", "Akademiyi Sanayiyle Buluşturmak"), text: b("We turn academic knowledge — from nanotechnology and drug carrier systems to formulation development — into practical, compliant products that reach real users.", "Nanoteknolojiden ilaç taşıyıcı sistemlere ve formülasyon geliştirmeye kadar akademik birikimi; uygulanabilir, mevzuata uyumlu ve son kullanıcıya ulaşan ürünlere dönüştürüyoruz.") },
      { title: b("Safety and Quality", "Güvenlik ve Kalite"), text: b("Safety and efficacy guide every decision we take. We document our processes carefully and conduct our work in alignment with EMA, FDA, and TİTCK guidelines.", "Güvenlik ve etkinlik attığımız her adımda rehberimizdir. Süreçlerimizi titizlikle dokümante eder, çalışmalarımızı EMA, FDA ve TİTCK kılavuzlarıyla uyumlu yürütürüz.") },
      { title: b("Long-Term Partnerships", "Uzun Vadeli İş Birlikleri"), text: b("We work with startups and established brands as partners, not vendors: open communication, shared goals, and support from the first idea to market launch.", "Startup'lardan yerleşik markalara kadar iş ortaklarımızla tedarikçi değil, ortak gibi çalışıyoruz: açık iletişim, ortak hedefler ve ilk fikirden piyasaya çıkışa kadar destek.") },
    ],
    teamTitle: b("Our Expert Team", "Uzman Ekibimiz"),
    teamText: b("We are two pharmacists with an academic background; with our doctoral and postdoctoral research experience, we turn science into products grounded in safety and efficacy.", "Akademik kökenli iki eczacıyız; doktora ve doktora sonrası araştırma deneyimimizle bilimi, güvenlik ve etkinliğe dayalı ürünlere dönüştürüyoruz."),
    team: [
      {
        name: "Dr. Ecz. Nurbanu Demirtürk",
        role: b("Co-Founder", "Kurucu Ortak"),
        photo: nurbanuPhoto.url,
        bio: [
          b(
            "Dr. Nurbanu Demirtürk graduated from the Faculty of Pharmacy at Hacettepe University in 2018 and from the Faculty of Business at Anadolu University in 2022. She completed her PhD in 2024 in the Department of Pharmaceutical Technology at the Institute of Health Sciences, Hacettepe University. For her doctoral thesis she developed actively targeted, multi-drug loaded nanoparticle carrier systems aimed at overcoming drug resistance in the treatment of non-Hodgkin lymphoma, and evaluated the efficacy and safety of these systems in vitro and in vivo. During her doctoral studies she spent about seven months as a guest researcher at the University of Geneva in Switzerland under the TÜBİTAK 2214-A Fellowship for Doctoral Research Abroad. She is currently a postdoctoral researcher in the Department of Pharmaceutical Technology at the Faculty of Pharmacy of Hacettepe University.",
            "Dr. Ecz. Nurbanu Demirtürk, 2018 yılında Hacettepe Üniversitesi Eczacılık Fakültesinden, 2022 yılında ise Anadolu Üniversitesi İşletme Fakültesinden mezun olmuştur. Hacettepe Üniversitesi Sağlık Bilimleri Enstitüsü Farmasötik Teknoloji Ana Bilim Dalında doktora eğitimini 2024 yılında tamamlamıştır. Doktora tezi kapsamında, non-Hodgkin lenfoma tedavisinde ilaç direncinin aşılmasına yönelik aktif hedeflendirilmiş, çoklu ilaç yüklü nanopartiküler taşıyıcı sistemler geliştirmiş ve bu sistemlerin in vitro ve in vivo etkinlik ve güvenliliğini değerlendirmiştir. Doktora eğitimi sırasında TÜBİTAK 2214-A Yurt Dışı Doktora Sırası Araştırma Bursu kapsamında İsviçre'de Cenevre Üniversitesinde yaklaşık 7 ay misafir araştırmacı olarak bulunmuştur. Hâlen Hacettepe Üniversitesi Eczacılık Fakültesi Farmasötik Teknoloji Ana Bilim Dalında doktora sonrası araştırmacı olarak görev yapmaktadır.",
          ),
          b(
            "Her scientific work continues in the fields of nanotechnology, innovative drug carrier systems, targeted cancer therapies and pharmaceutical formulation development. She has research articles published in international scientific journals, national and international patent applications, and studies presented at international scientific congresses. She has taken part in academic research projects supported by TÜBİTAK and Scientific Research Projects (BAP), and her doctoral thesis was awarded the TÜBA-TEKNOFEST Doctoral Science Award.",
            "Bilimsel çalışmalarını nanoteknoloji, yenilikçi ilaç taşıyıcı sistemler, hedeflendirilmiş kanser tedavileri ve farmasötik formülasyon geliştirme alanlarında sürdürmektedir. Uluslararası bilimsel dergilerde yayımlanmış araştırma makaleleri, ulusal ve uluslararası patent başvuruları ve uluslararası bilimsel kongrelerde sunulmuş çalışmaları bulunmaktadır. TÜBİTAK ve Bilimsel Araştırma Projeleri (BAP) kapsamında desteklenen çeşitli akademik araştırma projelerinde görev almış, doktora teziyle TÜBA-TEKNOFEST Doktora Bilim Ödülü'ne layık görülmüştür.",
          ),
          b(
            "Alongside her academic work, Demirtürk has experience in industrial R&D: between 2021 and 2025 she worked as an R&D Specialist at BioGalenica R&D Education Consulting Import & Export Ltd. She also took part in industrial R&D projects supported by the TÜBİTAK Technology and Innovation Support Programs (TEYDEB), working on pharmaceutical product development, formulation and research and development processes.",
            "Akademik çalışmalarının yanı sıra endüstriyel Ar-Ge alanında da deneyime sahip olan Demirtürk, 2021-2025 yılları arasında BioGalenica Ar-Ge Eğitim Danışmanlık İthalat İhracat Ltd. Şti.'de Ar-Ge Uzmanı olarak görev yapmıştır. Ayrıca TÜBİTAK Teknoloji ve Yenilik Destek Programları Başkanlığı (TEYDEB) tarafından desteklenen sanayi Ar-Ge projelerinde yer almış; farmasötik ürün geliştirme, formülasyon ve araştırma-geliştirme süreçlerinde çalışmalar yürütmüştür.",
          ),
          b(
            "She is one of the founding partners of NG PHARMA CARE R&D Pharmaceuticals Cosmetics Education Consulting Inc., established in 2025 following a project supported by the TÜBİTAK BİGG 1812 Entrepreneurship Support Program. Alongside her academic research, she continues R&D, product development and entrepreneurship activities in pharmaceuticals and cosmetics.",
            "2025 yılında TÜBİTAK BİGG 1812 Girişimcilik Destek Programı kapsamında desteklenen proje doğrultusunda kurulan NG PHARMA CARE Ar-Ge İlaç Kozmetik Eğitim Danışmanlık A.Ş.'nin kurucu ortaklarından biridir. Akademik araştırmalarının yanı sıra ilaç ve kozmetik alanlarında Ar-Ge, ürün geliştirme ve girişimcilik faaliyetlerini sürdürmektedir.",
          ),
        ],
      },
      {
        name: "Dr. Ecz. Gizem Tezel Temel",
        role: b("Co-Founder", "Kurucu Ortak"),
        photo: gizemPhoto.url,
        bio: [
          b(
            "Dr. Gizem Tezel Temel graduated from the Faculty of Pharmacy at Hacettepe University in 2018 and completed her PhD in 2024 in the Department of Pharmaceutical Technology at the Institute of Health Sciences, Hacettepe University. Her doctoral thesis focused on the design, optimization and evaluation of memantine-loaded nanosystems for the treatment of neurodegenerative diseases.",
            "Dr. Ecz. Gizem Tezel Temel, 2018 yılında Hacettepe Üniversitesi Eczacılık Fakültesinden mezun olmuştur. Hacettepe Üniversitesi Sağlık Bilimleri Enstitüsü Farmasötik Teknoloji Anabilim Dalında doktora eğitimini 2024 yılında tamamlamıştır. Doktora tezinde nörodejeneratif hastalıkların tedavisine yönelik memantin yüklü nanosistemlerin tasarımı, optimizasyonu ve değerlendirilmesi üzerine çalışmıştır.",
          ),
          b(
            "During her doctoral studies, she spent seven months as a guest researcher at the Mayo Clinic Medical Microrobots Laboratory in the United States under the TÜBİTAK 2214-A Fellowship for Doctoral Research Abroad. Between 2018 and 2021 she worked as an assistant formulation specialist at the İLKO Pharmaceuticals R&D Center, taking part in formulation development projects supported by the TÜBİTAK 1501 Industrial R&D Support Program. From 2021 to 2025 she worked as a research assistant in the Department of Pharmaceutical Technology at the Faculty of Pharmacy of Süleyman Demirel University. She is currently a postdoctoral researcher in the Department of Pharmaceutical Technology at the Faculty of Pharmacy of Hacettepe University.",
            "Doktora eğitimi sırasında TÜBİTAK 2214-A Yurt Dışı Doktora Sırası Araştırma Bursu kapsamında ABD'de Mayo Clinic Tıbbi Mikrorobotlar Laboratuvarında 7 ay misafir araştırmacı olarak bulunmuştur. 2018-2021 yılları arasında İLKO İlaç Ar-Ge Merkezinde formülasyon uzman yardımcısı olarak çalışmış, bu süreçte TÜBİTAK 1501 Sanayi Ar-Ge Destek Programı kapsamında desteklenen formülasyon geliştirme projelerinde yer almıştır. 2021-2025 yılları arasında Süleyman Demirel Üniversitesi Eczacılık Fakültesi Farmasötik Teknoloji Anabilim Dalında araştırma görevlisi olarak çalışmıştır. Hâlen Hacettepe Üniversitesi Eczacılık Fakültesi Farmasötik Teknoloji Anabilim Dalında doktora sonrası araştırmacı olarak görev yapmaktadır.",
          ),
          b(
            "Her scientific work focuses on nanotechnological drug carrier systems, micro/nanomotors, nanofibers, the treatment of neurodegenerative diseases and pharmaceutical formulation development. She has research articles published in international scientific journals, national and international patent applications, and studies presented at national and international scientific congresses. She has taken part in projects supported by TÜBİTAK, TÜBİTAK TEYDEB and Scientific Research Projects.",
            "Bilimsel çalışmalarını nanoteknolojik ilaç taşıyıcı sistemler, mikro/nanomotorlar, nanofiberler, nörodejeneratif hastalıkların tedavisi ve farmasötik formülasyon geliştirme alanlarında yoğunlaştırmıştır. Uluslararası bilimsel dergilerde yayımlanmış araştırma makaleleri, ulusal ve uluslararası patent başvuruları ile ulusal ve uluslararası bilimsel kongrelerde sunulmuş çalışmaları bulunmaktadır. TÜBİTAK, TÜBİTAK TEYDEB ve Bilimsel Araştırma Projeleri kapsamında desteklenen çeşitli projelerde görev almıştır.",
          ),
          b(
            "She is one of the founding partners of NG PHARMA CARE R&D Pharmaceuticals Cosmetics Education Consulting Inc., established in 2025 following a project supported by the TÜBİTAK BİGG 1812 Entrepreneurship Support Program. She pursues her academic career alongside R&D and entrepreneurship work for the pharmaceutical and cosmetics industries.",
            "2025 yılında TÜBİTAK BİGG 1812 Girişimcilik Destek Programı kapsamında desteklenen proje doğrultusunda kurulan NG PHARMA CARE Ar-Ge İlaç Kozmetik Eğitim Danışmanlık A.Ş.'nin kurucu ortaklarından biridir. Akademik kariyerini, ilaç ve kozmetik sektörüne yönelik Ar-Ge ve girişimcilik çalışmalarıyla bir arada sürdürmektedir.",
          ),
        ],
      },
    ],
    certTitle: b("Certifications", "Sertifikalar"),
    guidelineText: b(
      "We conduct our work in alignment with EMA, FDA and TİTCK guidelines.",
      "Çalışmalarımızı EMA, FDA ve TİTCK kılavuzlarıyla uyumlu olarak yürütüyoruz.",
    ),
    certs: [
      {
        name: b("Laboratory Animal Experiments Certificate", "Deney Hayvanları Kullanım Sertifikası"),
        text: b("Qualified to plan and carry out experiments on laboratory animals.", "Deney hayvanları üzerinde deney planlama ve yürütme yetkinliği."),
      },
      {
        name: b("Cosmetic Safety Assessor Certificate", "Kozmetik Güvenlilik Değerlendiricisi Sertifikası"),
        text: b("Qualified to prepare cosmetic product safety assessments.", "Kozmetik ürün güvenlilik değerlendirme raporlarını hazırlama yetkinliği."),
      },
      {
        name: b("ISO 27001:2013 Information Security Management System Awareness", "ISO 27001:2013 Bilgi Güvenliği Yönetim Sistemi Farkındalık"),
        text: b("Awareness training certificate in information security management systems.", "Bilgi güvenliği yönetim sistemleri alanında farkındalık eğitimi sertifikası."),
      },
      {
        name: b("ISO 27001:2013 Information Security Management System Internal Auditor", "ISO 27001:2013 Bilgi Güvenliği Yönetim Sistemi İç Tetkikçi"),
        text: b("Internal auditor training certificate in information security management systems.", "Bilgi güvenliği yönetim sistemleri alanında iç tetkikçi eğitimi sertifikası."),
      },
    ],
    ctaTitle: b("Join Us in Shaping the Future of Health & Wellness", "Sağlık ve Refahın Geleceğini Şekillendirmede Bize Katılın"),
    ctaText: b("Discover how our expertise can support your next project.", "Uzmanlığımızın bir sonraki projenizi nasıl destekleyebileceğini keşfedin."),
    ctaButton: b("Contact Us", "Bize Ulaşın"),
  },

  services: {
    title: b("Our Services", "Hizmetlerimiz"),
    subtitle: b("Comprehensive solutions for pharmaceutical and cosmetic development", "Farmasötik ve kozmetik geliştirme için kapsamlı çözümler"),
    introTitle: b("End-to-End Solutions", "Uçtan Uca Çözümler"),
    introText: b(
      "From initial concept to market launch, we provide comprehensive services that cover every stage of pharmaceutical and cosmetic product development. Our integrated approach ensures seamless project execution and optimal outcomes.",
      "İlk konseptten piyasaya sürüme kadar, farmasötik ve kozmetik ürün geliştirmesinin her aşamasını kapsayan kapsamlı hizmetler sunuyoruz. Entegre yaklaşımımız kusursuz proje yürütme ve optimal sonuçlar sağlar.",
    ),
    details: [
      {
        title: b("Scientific & Technical R&D", "Bilimsel ve Teknik Ar-Ge Çalışmaları"),
        lead: b("Evidence-based research and planning that lays the scientific groundwork for your products.", "Ürünlerinizin bilimsel temelini oluşturan kanıta dayalı araştırma ve planlama çalışmaları."),
        items: [
          b("Scientific literature review", "Bilimsel literatür taraması"),
          b("Patent search and competitor patent analysis", "Patent taraması ve rakip patentlerin incelenmesi"),
          b("Development of innovative product ideas", "Yenilikçi ürün fikirlerinin geliştirilmesi"),
          b("Formulation design and theoretical optimization", "Formülasyon tasarımı ve teorik optimizasyonu"),
          b("Raw material and active ingredient research", "Hammadde ve etkin madde araştırmaları"),
          b("Raw material–formulation compatibility assessment", "Hammadde–formülasyon uyumluluğunun değerlendirilmesi"),
          b("Scientific review of product ingredients", "Ürün içeriklerinin bilimsel açıdan incelenmesi"),
          b("Design of experimental study plans", "Deneysel çalışma planlarının oluşturulması"),
          b("Analytical method research", "Analitik yöntem araştırmaları"),
          b("Preparation of stability study protocols", "Stabilite çalışma protokollerinin hazırlanması"),
          b("Planning of quality control tests", "Kalite kontrol testlerinin planlanması"),
          b("Statistical evaluation of experimental data", "Deneysel verilerin istatistiksel değerlendirilmesi"),
          b("R&D feasibility reports", "Ar-Ge fizibilite raporlarının hazırlanması"),
        ],
      },
      {
        title: b("Cosmetic Product Development & Portfolio Building", "Kozmetik Ürün Geliştirme ve Portföy Oluşturma"),
        lead: b("From market analysis to product concepts, we help you build a strong cosmetic portfolio.", "Pazar analizinden ürün konseptine kadar güçlü bir kozmetik portföy oluşturmanıza destek oluyoruz."),
        items: [
          b("Ingredient analysis of cosmetic products on the market", "Piyasadaki kozmetik ürünlerin içerik analizleri"),
          b("Competitor product comparison tables", "Rakip ürün karşılaştırma tablolarının hazırlanması"),
          b("Research on innovative cosmetic ingredients", "Yenilikçi kozmetik içeriklerinin araştırılması"),
          b("Product concepts for target audiences", "Hedef kitleye yönelik ürün konseptlerinin geliştirilmesi"),
          b("Building a formulation library", "Formülasyon kütüphanesinin oluşturulması"),
          b("Product development cost calculation", "Ürün geliştirme maliyetlerinin hesaplanması"),
          b("Raw material supplier research", "Hammadde tedarikçilerinin araştırılması"),
          b("Contract manufacturer research", "Fason üretici firmaların araştırılması"),
          b("Evaluation of packaging alternatives", "Ambalaj alternatiflerinin değerlendirilmesi"),
          b("Scientific substantiation of product claims", "Ürün iddialarının bilimsel dayanaklarının araştırılması"),
          b("Planning of product lines and collections", "Ürün serilerinin ve koleksiyonlarının planlanması"),
          b("Preliminary work for product technical files", "Ürün teknik bilgi dosyalarının hazırlanmasına yönelik ön çalışmalar"),
        ],
      },
      {
        title: b("Project Writing & Consulting", "Proje Yazımı ve Danışmanlık"),
        lead: b("Grant applications, business plans and funding strategies backed by academic and R&D experience.", "Akademik ve Ar-Ge tecrübemizle hibe başvuruları, iş planları ve fon stratejileri."),
        items: [
          b("TÜBİTAK TEYDEB project writing", "TÜBİTAK TEYDEB proje yazımı"),
          b("TÜBİTAK BiGG project consulting", "TÜBİTAK BİGG proje danışmanlığı"),
          b("KOSGEB project consulting", "KOSGEB proje danışmanlığı"),
          b("Research on national and international funding sources", "Ulusal ve uluslararası fon kaynaklarının araştırılması"),
          b("Project budget preparation", "Proje bütçelerinin hazırlanması"),
          b("Work packages and timelines", "İş paketlerinin ve zaman çizelgelerinin oluşturulması"),
          b("Project progress and final reports", "Proje ilerleme ve sonuç raporlarının hazırlanması"),
          b("Technological feasibility studies", "Teknolojik fizibilite çalışmaları"),
          b("Business plan preparation", "İş planı hazırlanması"),
          b("Investor presentations", "Yatırımcı sunumlarının hazırlanması"),
          b("University–industry collaboration projects", "Üniversite–sanayi iş birliği projelerinin geliştirilmesi"),
        ],
      },
      {
        title: b("Licensing, Regulation & Documentation", "Ruhsatlandırma, Mevzuat ve Dokümantasyon"),
        lead: b("Regulatory follow-up and technical documentation that keep your products compliant.", "Ürünlerinizi mevzuata uygun tutan regülasyon takibi ve teknik dokümantasyon."),
        items: [
          b("Monitoring cosmetic and pharmaceutical regulations", "Kozmetik ve ilaç mevzuatının takibi"),
          b("Preliminary review of cosmetic product labels", "Kozmetik ürün etiketlerinin ön değerlendirmesi"),
          b("Preparation of INCI ingredient lists", "INCI içerik listelerinin hazırlanması"),
          b("Preliminary regulatory review of product claims", "Ürün iddialarının mevzuata uygunluğunun ön değerlendirmesi"),
          b("Product Information File (PIF) preparation", "Ürün Bilgi Dosyası (PIF) hazırlık çalışmaları"),
          b("Review of raw material documents (CoA, SDS, TDS)", "Hammadde teknik belgelerinin incelenmesi (CoA, SDS, TDS)"),
          b("Standard operating procedures (SOP)", "Standart operasyon prosedürlerinin (SOP) hazırlanması"),
          b("GMP documentation infrastructure", "GMP dokümantasyon altyapısının oluşturulması"),
          b("Risk assessment documents", "Risk değerlendirme dokümanlarının hazırlanması"),
          b("Quality management system documentation", "Kalite yönetim sistemi dokümantasyonu"),
          b("Technical specifications", "Teknik şartnamelerin hazırlanması"),
        ],
      },
      {
        title: b("Training Activities", "Eğitim Faaliyetleri"),
        lead: b("Online and in-person training programs for professionals, pharmacists and institutions.", "Profesyoneller, eczacılar ve kurumlar için online ve yüz yüze eğitim programları."),
        items: [
          b("Online training programs", "Online eğitim programları"),
          b("Webinars", "Webinarlar"),
          b("Cosmetic formulation training", "Kozmetik formülasyon eğitimleri"),
          b("Pharmaceutical technology training", "Farmasötik teknoloji eğitimleri"),
          b("Nanotechnology training", "Nanoteknoloji eğitimleri"),
          b("Scientific research methods training", "Bilimsel araştırma yöntemleri eğitimleri"),
          b("Project writing training", "Proje yazma eğitimleri"),
          b("Scientific article writing training", "Bilimsel makale yazma eğitimleri"),
          b("Professional training for pharmacists", "Eczacılara yönelik mesleki eğitimler"),
          b("Training videos", "Eğitim videoları"),
          b("Training booklets and e-books", "Eğitim kitapçıkları ve e-kitaplar"),
          b("Hands-on workshop content", "Uygulamalı atölye içerikleri"),
          b("Custom training packages for institutions", "Kurumlara özel eğitim paketleri"),
        ],
      },
      {
        title: b("Digital Products", "Dijital Ürünler"),
        lead: b("Ready-to-use guides, tools and templates for formulation and R&D work.", "Formülasyon ve Ar-Ge çalışmaları için kullanıma hazır rehberler, araçlar ve şablonlar."),
        items: [
          b("Cosmetic formulation guides", "Kozmetik formülasyon rehberleri"),
          b("Raw material information cards", "Hammadde bilgi kartları"),
          b("Cosmetic ingredient glossary", "Kozmetik içerik sözlüğü"),
          b("Formulation calculation tools", "Formülasyon hesaplama araçları"),
          b("HLB calculation tools", "HLB hesaplama araçları"),
          b("Product cost calculation templates", "Ürün maliyet hesaplama şablonları"),
          b("Stability tracking templates", "Stabilite takip şablonları"),
          b("R&D laboratory documentation packages", "Ar-Ge laboratuvarı dokümantasyon paketleri"),
          b("Project writing templates", "Proje yazım şablonları"),
          b("Recorded online training packages", "Kayıtlı online eğitim paketleri"),
          b("Cosmetic entrepreneurship guides", "Kozmetik girişimciliği rehberleri"),
        ],
      },
    ],
    processTitle: b("Our Process", "Sürecimiz"),
    process: [
      { title: b("Consultation", "Danışma"), text: b("Initial discussion to understand your needs and objectives", "İhtiyaçlarınızı ve hedeflerinizi anlamak için ilk görüşme") },
      { title: b("Planning", "Planlama"), text: b("Develop comprehensive project plan and timeline", "Kapsamlı proje planı ve zaman çizelgesi geliştirme") },
      { title: b("Execution", "Yürütme"), text: b("Implementation with regular progress updates", "Düzenli ilerleme güncellemeleri ile uygulama") },
      { title: b("Delivery", "Teslimat"), text: b("Final results with complete documentation", "Eksiksiz dokümantasyon ile nihai sonuçlar") },
    ],
    ctaTitle: b("Ready to Start Your Project?", "Projenizi Başlatmaya Hazır mısınız?"),
    ctaText: b("Contact us today to discuss how our services can support your development goals.", "Hizmetlerimizin geliştirme hedeflerinizi nasıl destekleyebileceğini tartışmak için bugün bizimle iletişime geçin."),
    ctaButton: b("Request a Consultation", "Danışma Talep Et"),
  },

  thankYou: {
    title: b("Thank you", "Teşekkürler"),
    message: b("We will get back to you as soon as possible.", "En kısa sürede dönüş yapacağız."),
    home: b("Back to Home", "Ana Sayfaya Dön"),
    contact: b("Back to Contact", "İletişim Sayfasına Dön"),
    metaTitle: b("Thank You - NG Pharma & Care", "Teşekkürler - NG Pharma & Care"),
    metaDescription: b("Thank you for contacting NG Pharma & Care. Our team will get back to you as soon as possible.", "NG Pharma & Care ile iletişime geçtiğiniz için teşekkürler. Ekibimiz en kısa sürede size dönüş yapacaktır."),
  },

  contactPage: {
    title: b("Contact Us", "İletişim"),
    subtitle: b("Get in touch with our team of experts", "Uzman ekibimizle iletişime geçin"),
    formTitle: b("Send Us a Message", "Bize Mesaj Gönderin"),
    formIntro: b("Fill out the form below and our team will get back to you within 24 hours.", "Aşağıdaki formu doldurun, ekibimiz 24 saat içinde size geri dönecek."),
    fields: {
      firstName: b("First Name *", "Ad *"),
      lastName: b("Last Name *", "Soyad *"),
      email: b("Email Address *", "E-posta Adresi *"),
      phone: b("Phone Number", "Telefon Numarası"),
      company: b("Company/Organization", "Şirket/Kuruluş"),
      subject: b("Subject *", "Konu *"),
      message: b("Message *", "Mesaj *"),
      consent: b("I agree to the processing of my personal data according to the privacy policy *", "Kişisel verilerimin gizlilik politikasına göre işlenmesini kabul ediyorum *"),
    },
    subjectPlaceholder: b("Select a subject", "Bir konu seçin"),
    subjects: [
      b("General Inquiry", "Genel Sorgu"),
      b("Research & Development", "Araştırma & Geliştirme"),
      b("Contract Manufacturing", "Sözleşmeli Üretim"),
      b("Regulatory Consulting", "Düzenleyici Danışmanlık"),
      b("Partnership Opportunities", "Ortaklık Fırsatları"),
      b("Careers", "Kariyer"),
      b("Other", "Diğer"),
    ],
    send: b("Send Message", "Mesaj Gönder"),
    infoTitle: b("Contact Information", "İletişim Bilgileri"),
    labels: {
      address: b("Address", "Adres"),
      email: b("Email", "E-posta"),
    },
    faqTitle: b("Frequently Asked Questions", "Sıkça Sorulan Sorular"),
    faqs: [
      { q: b("What is your typical project timeline?", "Tipik proje süreniz nedir?"), a: b("Project timelines vary depending on complexity and scope. Research projects typically take 6-12 months, while manufacturing coordination and regulatory consulting projects can range from 3-18 months. Contact us for a specific timeline estimate.", "Proje süreleri karmaşıklığa ve kapsama bağlı olarak değişir. Araştırma projeleri genellikle 6-12 ay sürerken, üretim koordinasyonu ve düzenleyici danışmanlık projeleri 3-18 ay arasında değişebilir. Belirli bir süre tahmini için bizimle iletişime geçin.") },
      { q: b("Do you work with international clients?", "Uluslararası müşterilerle çalışıyor musunuz?"), a: b("Yes, we serve clients globally and have experience with regulatory requirements in multiple countries including the US, EU, and Asia-Pacific regions.", "Evet, küresel olarak müşterilere hizmet veriyoruz ve ABD, AB ve Asya-Pasifik bölgeleri dahil birden fazla ülkede düzenleyici gereklilikler konusunda deneyime sahibiz.") },
      { q: b("What certifications do you hold?", "Hangi sertifikalara sahipsiniz?"), a: b("Our team holds Laboratory Animal Experiments and Cosmetic Safety Assessor certificates, as well as ISO 27001:2013 Information Security Management System Awareness and Internal Auditor training certificates. We conduct our work in alignment with EMA, FDA and TİTCK guidelines.", "Ekibimiz Deney Hayvanları Kullanım Sertifikası ve Kozmetik Güvenlilik Değerlendiricisi Sertifikasının yanı sıra ISO 27001:2013 Bilgi Güvenliği Yönetim Sistemi Farkındalık ve İç Tetkikçi eğitim sertifikalarına sahiptir. Çalışmalarımızı EMA, FDA ve TİTCK kılavuzlarıyla uyumlu olarak yürütüyoruz.") },
      { q: b("Can you help with product development from concept to market?", "Konseptten pazara ürün geliştirmede yardımcı olabilir misiniz?"), a: b("Absolutely. We offer end-to-end services covering all stages from initial research and formulation development through regulatory approval and market launch. When production is required, we coordinate it with GMP-compliant partner facilities.", "Kesinlikle. İlk araştırma ve formülasyon geliştirmeden düzenleyici onay ve piyasaya sürüme kadar tüm aşamaları kapsayan uçtan uca hizmetler sunuyoruz. Üretimin gerekli olduğu durumlarda bu süreci GMP uyumlu iş ortağı tesislerle koordine ediyoruz.") },
      { q: b("Do you have your own manufacturing facility?", "Kendi üretim tesisiniz var mı?"), a: b("We do not operate our own manufacturing facility. When production is required, we support our clients in selecting and coordinating with GMP-compliant contract manufacturers and follow the process on their behalf.", "Kendi üretim tesisimiz bulunmuyor. Üretimin gerekli olduğu durumlarda GMP uyumlu fason üretim tesislerinin seçimi ve koordinasyonunda müşterilerimize destek oluyor, süreci onların adına takip ediyoruz.") },
      { q: b("How do I request a quote or consultation?", "Teklif veya danışma nasıl talep ederim?"), a: b("Simply fill out the contact form above or reach out to us directly via email or phone. We'll schedule an initial consultation to discuss your project requirements and provide a detailed proposal.", "Yukarıdaki iletişim formunu doldurun veya e-posta veya telefon yoluyla doğrudan bize ulaşın. Proje gereksinimlerinizi tartışmak ve ayrıntılı bir teklif sunmak için ilk bir danışma planlayacağız.") },
    ],
  },
};
