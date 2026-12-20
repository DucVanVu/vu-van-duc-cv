const cvData = {
  name: { en: "Vu Van Duc", vi: "Vũ Văn Đức" },
  title: { en: "Fullstack Engineer", vi: "Kỹ sư Fullstack" },
  email: "vanducv739@gmail.com",
  phone: "+84345329573",
  location: { en: "Hanoi, Vietnam", vi: "Hà Nội, Việt Nam" },
  linkedin: "https://www.linkedin.com/in/v%C5%A9-v%C4%83n-%C4%91%E1%BB%A9c-8ba8891a0/",
  summary: {
    en: "Fullstack Engineer with 5+ years of experience building web applications across banking, e-commerce, and Web3. Currently working onsite at VPBank, developing banking features with Java Spring Boot, ASP.NET, React, and Angular.",
    vi: "Kỹ sư Fullstack với hơn 5 năm kinh nghiệm phát triển ứng dụng web trong lĩnh vực ngân hàng, thương mại điện tử và Web3. Hiện đang làm onsite tại VPBank, phát triển các tính năng ngân hàng với Java Spring Boot, ASP.NET, React và Angular."
  },
  experience: [
    {
      company: "Sphinx", role: { en: "Fullstack Engineer", vi: "Kỹ sư Fullstack" }, date: "06/2026 – Present", team: 20,
      context: { en: "Client: VPBank (onsite) · Internal banking systems", vi: "Khách hàng: VPBank (onsite) · Hệ thống nội bộ ngân hàng" },
      summary: { en: "Internal systems for VPBank covering data processing, notarization, legal-fee tracking, and document management.", vi: "Các hệ thống nội bộ của VPBank về xử lý dữ liệu, công chứng, theo dõi án phí và quản lý văn bản." },
      highlights: [
        { en: "Built SQL data-processing jobs on SQL Server using SQL Server Data Tools (SSDT) to prepare data for downstream banking systems.", vi: "Xây dựng các job xử lý dữ liệu bằng SQL trên SQL Server với SQL Server Data Tools (SSDT), chuẩn bị dữ liệu cho các hệ thống nghiệp vụ." },
        { en: "Developed the bank's notarization portal end to end, from backend APIs to the user interface.", vi: "Phát triển trang công chứng của ngân hàng từ API backend đến giao diện người dùng." },
        { en: "Built an alerting tool that flags cases eligible for refund of court-fee advances.", vi: "Xây dựng công cụ cảnh báo các hồ sơ đủ điều kiện hoàn tạm ứng án phí." },
        { en: "Built a document management module with automatic document numbering.", vi: "Xây dựng module quản lý văn bản với cơ chế sinh số văn bản tự động." },
        { en: "Worked directly with the System Analyst on requirements, and owned deployment (DevOps) and testing (QC) for my features.", vi: "Làm việc trực tiếp với System Analyst về yêu cầu nghiệp vụ; đảm nhận cả triển khai (DevOps) và kiểm thử (QC) cho các tính năng mình phát triển." }
      ],
      tags: ["Java Spring Boot", "ASP.NET", "React", "Angular", "SQL Server", "SSDT"]
    },
    {
      company: "Bino Media", role: { en: "Frontend Engineer", vi: "Kỹ sư Frontend" }, date: "11/2025 – 05/2026", team: 15,
      context: { en: "Community-based social platform", vi: "Nền tảng mạng xã hội cộng đồng" },
      summary: { en: "A social networking platform where users create content, interact, and join real-time discussions, with scalable content feeds powered by a GraphQL-based architecture.", vi: "Nền tảng mạng xã hội cho phép người dùng tạo nội dung, tương tác và thảo luận theo thời gian thực, với news feed có khả năng mở rộng trên kiến trúc GraphQL." },
      highlights: [
        { en: "Developed scalable frontend features using React and Next.js.", vi: "Phát triển các tính năng frontend có khả năng mở rộng với React và Next.js." },
        { en: "Integrated GraphQL APIs for efficient data synchronization and state management.", vi: "Tích hợp GraphQL API để đồng bộ dữ liệu và quản lý state hiệu quả." },
        { en: "Reduced page load time by 30% and improved Core Web Vitals (LCP, CLS) through lazy loading, code splitting, and image optimization.", vi: "Giảm 30% thời gian tải trang và cải thiện Core Web Vitals (LCP, CLS) nhờ lazy loading, code splitting và tối ưu ảnh." }
      ],
      tags: ["React", "Next.js", "GraphQL", "TypeScript", "Zustand", "React Query"]
    },
    {
      company: "Iart Holding", role: { en: "Fullstack Engineer", vi: "Kỹ sư Fullstack" }, date: "03/2025 – 11/2025", team: 9,
      context: { en: "Print-on-demand e-commerce & product management", vi: "Thương mại điện tử in theo yêu cầu & quản lý sản phẩm" },
      summary: { en: "A print-on-demand platform that lets merchants create, manage, and sell customized products, covering product catalogs, order processing, and business workflows on a multi-service architecture.", vi: "Nền tảng in theo yêu cầu (POD) giúp người bán tạo, quản lý và bán sản phẩm tùy biến; bao gồm danh mục sản phẩm, xử lý đơn hàng và quy trình nghiệp vụ trên kiến trúc multi-service." },
      highlights: [
        { en: "Led fullstack development, designing a scalable frontend architecture and integrating backend services.", vi: "Dẫn dắt phát triển fullstack, thiết kế kiến trúc frontend có khả năng mở rộng và tích hợp các dịch vụ backend." },
        { en: "Built reusable UI components and RESTful APIs for product and order management.", vi: "Xây dựng thư viện UI component tái sử dụng và REST API quản lý sản phẩm, đơn hàng." },
        { en: "Implemented complex business logic across frontend and backend services.", vi: "Hiện thực các logic nghiệp vụ phức tạp xuyên suốt frontend và backend." }
      ],
      tags: ["Vue.js", "React", "Node.js", "REST APIs"]
    },
    {
      company: "Alpha Block", role: { en: "Fullstack Engineer", vi: "Kỹ sư Fullstack" }, date: "09/2022 – 03/2025", team: 8,
      context: { en: "Web3 application platform", vi: "Nền tảng ứng dụng Web3" },
      summary: { en: "A decentralized platform integrating MetaMask and WalletConnect for on-chain interactions, with real-time blockchain data served through GraphQL and indexing services.", vi: "Nền tảng phi tập trung tích hợp ví MetaMask và WalletConnect cho các tương tác on-chain, cung cấp dữ liệu blockchain theo thời gian thực qua GraphQL và dịch vụ indexing." },
      highlights: [
        { en: "Developed and maintained fullstack Web3 applications integrating MetaMask and WalletConnect.", vi: "Phát triển và duy trì các ứng dụng Web3 fullstack tích hợp ví MetaMask và WalletConnect." },
        { en: "Built optimized React and Next.js interfaces for seamless wallet interaction.", vi: "Xây dựng giao diện React và Next.js tối ưu cho trải nghiệm kết nối ví mượt mà." },
        { en: "Designed NestJS backend services for Web3 data processing and API integration.", vi: "Thiết kế dịch vụ backend NestJS xử lý dữ liệu Web3 và tích hợp API." },
        { en: "Indexed and queried on-chain data with SubQuery and GraphQL for real-time updates.", vi: "Index và truy vấn dữ liệu on-chain bằng SubQuery và GraphQL để cập nhật theo thời gian thực." },
        { en: "Cut load time by approximately 30% by optimizing database queries and backend code, plus lazy loading and code splitting on the frontend.", vi: "Giảm khoảng 30% thời gian tải nhờ tối ưu truy vấn cơ sở dữ liệu và code backend, kết hợp lazy loading và code splitting ở frontend." },
        { en: "Contributed reusable architecture and scalable components across multiple Web3 products.", vi: "Đóng góp kiến trúc tái sử dụng và component có khả năng mở rộng cho nhiều sản phẩm Web3." }
      ],
      tags: ["React", "Next.js", "NestJS", "GraphQL", "SubQuery", "PostgreSQL"]
    },
    {
      company: "Globits", role: { en: "Fullstack Engineer", vi: "Kỹ sư Fullstack" }, date: "07/2021 – 05/2022", team: 6,
      context: { en: "Enterprise systems", vi: "Hệ thống doanh nghiệp" },
      summary: { en: "Internal enterprise software supporting business operations, with modules for data management, reporting, and process automation.", vi: "Phần mềm doanh nghiệp nội bộ hỗ trợ vận hành, gồm các module quản lý dữ liệu, báo cáo và tự động hóa quy trình." },
      highlights: [
        { en: "Developed enterprise applications using Spring Boot and modern frontend frameworks.", vi: "Phát triển ứng dụng doanh nghiệp với Spring Boot và các framework frontend hiện đại." },
        { en: "Built scalable APIs and reusable UI components for internal business systems.", vi: "Xây dựng API có khả năng mở rộng và UI component tái sử dụng cho hệ thống nội bộ." },
        { en: "Improved system reliability and resolved critical production issues.", vi: "Nâng cao độ ổn định hệ thống và xử lý các sự cố production nghiêm trọng." }
      ],
      tags: ["Java Spring Boot", "React", "Angular", "REST APIs", "MySQL"]
    }
  ],
  projects: [
    {
      name: { en: "TOEIC Practice & Learning Platform", vi: "Nền tảng luyện thi và học TOEIC" }, date: "11/2023 – 06/2024", link: "https://studytoeic.vercel.app",
      summary: { en: "An online TOEIC preparation platform with practice tests, full exam simulations, automatic scoring, structured learning paths, and progress tracking.", vi: "Nền tảng luyện thi TOEIC trực tuyến với bài luyện tập, đề thi mô phỏng, chấm điểm tự động, lộ trình học và theo dõi tiến độ." },
      highlights: [
        { en: "Built realistic exam simulations with auto-scoring.", vi: "Xây dựng đề thi mô phỏng sát thực tế với chấm điểm tự động." },
        { en: "Developed responsive interfaces with the Next.js App Router, optimized for performance.", vi: "Phát triển giao diện responsive với Next.js App Router, tối ưu hiệu năng." },
        { en: "Designed RESTful APIs with NestJS and PostgreSQL for users, tests, and learning progress.", vi: "Thiết kế REST API với NestJS và PostgreSQL quản lý người dùng, đề thi và tiến độ học." },
        { en: "Integrated Django Admin for content and user management.", vi: "Tích hợp Django Admin để quản lý nội dung và người dùng." },
        { en: "Containerized the whole stack with Docker for streamlined deployment.", vi: "Đóng gói toàn bộ hệ thống bằng Docker để triển khai nhanh gọn." }
      ],
      tags: ["Next.js", "NestJS", "PostgreSQL", "Docker", "Django Admin"]
    }
  ],
  skills: [
    { label: { en: "Frontend", vi: "Frontend" }, values: "React, Next.js, Vue.js, Angular, TypeScript, JavaScript (ES6+)" },
    { label: { en: "Backend", vi: "Backend" }, values: "Node.js, NestJS, Java Spring Boot, ASP.NET, REST APIs" },
    { label: { en: "State & data", vi: "State & dữ liệu" }, values: "Redux, React Query, Zustand, GraphQL" },
    { label: { en: "Database", vi: "Cơ sở dữ liệu" }, values: "PostgreSQL, MySQL, SQL Server, MongoDB" },
    { label: { en: "Tools & practices", vi: "Công cụ & quy trình" }, values: "Git, Docker, CI/CD, GitHub Actions, SEO, performance optimization, Agile/Scrum" },
    { label: { en: "AI-assisted development", vi: "Phát triển với AI" }, featured: true, values: ["Claude Code", "Codex", "Gemini", "Antigravity", "Cursor"] }
  ],
  education: [{ school: { en: "Academy of Cryptography Techniques (KMA)", vi: "Học viện Kỹ thuật Mật mã (KMA)" }, degree: { en: "Engineer's Degree in Information Technology · Graduated with Distinction (Very Good)", vi: "Bằng Kỹ sư Công nghệ thông tin · Tốt nghiệp loại Giỏi" }, date: "2018 – 2023" }]
};

const copy = {
  en: { skip: "Skip to content", availability: "OPEN TO OPPORTUNITIES", role: "Fullstack Engineer", contact: "Get in touch", print: "Print CV", contactLabel: "CONTACT", location: "Hanoi, Vietnam", focusLabel: "FOCUS", focus: "Web products · Scalable systems", experienceTitle: "Experience", projectsTitle: "Personal project", skillsTitle: "Skills", educationTitle: "Education", backToTop: "Back to top ↑", footerNote: "Designed to print beautifully.", period: "Present", tech: "TECH STACK", team: "Team of {n}" },
  vi: { skip: "Chuyển đến nội dung", availability: "SẴN SÀNG ĐÓN CƠ HỘI MỚI", role: "Kỹ sư Fullstack", contact: "Liên hệ với tôi", print: "In CV", contactLabel: "LIÊN HỆ", location: "Hà Nội, Việt Nam", focusLabel: "CHUYÊN MÔN", focus: "Sản phẩm web · Hệ thống mở rộng", experienceTitle: "Kinh nghiệm", projectsTitle: "Dự án cá nhân", skillsTitle: "Kỹ năng", educationTitle: "Học vấn", backToTop: "Lên đầu trang ↑", footerNote: "Tối ưu cho bản in.", period: "Hiện tại", tech: "CÔNG NGHỆ", team: "Team {n} người" }
};

// Role-specific versions of the CV. A page opts in with <html data-variant="name"> (see java/index.html).
// Each one only reorders or re-words real content from cvData above.
const variants = {
  frontend: {
    role: { en: "Frontend Engineer", vi: "Kỹ sư Frontend" },
    summary: {
      en: "Frontend Engineer with 5+ years of experience building web interfaces for banking, e-commerce and enterprise applications. I led the frontend architecture design for a merchant platform, translated business requirements into technical designs and built accessible interfaces from Figma wireframes for desktop and mobile. Onsite at VPBank, I take internal banking features from requirements analysis through testing and release.",
      vi: "Kỹ sư Frontend với hơn 5 năm kinh nghiệm phát triển giao diện web cho ngân hàng, thương mại điện tử và hệ thống doanh nghiệp. Tôi từng chủ trì thiết kế kiến trúc frontend cho nền tảng bán hàng, chuyển yêu cầu nghiệp vụ thành tài liệu thiết kế kỹ thuật và xây dựng giao diện cho máy tính và điện thoại từ wireframe trên Figma, chú trọng khả năng tiếp cận. Hiện tôi làm việc tại VPBank, phụ trách các tính năng nội bộ từ phân tích yêu cầu đến kiểm thử và triển khai."
    },
    skills: [
      { label: { en: "Languages", vi: "Ngôn ngữ" }, values: "JavaScript (ES6+), TypeScript, HTML5, CSS3, SCSS" },
      { label: { en: "Frameworks & libraries", vi: "Framework & thư viện" }, values: "React, Next.js, Vue.js, Angular, AngularJS, jQuery, Bootstrap" },
      { label: { en: "UI & performance", vi: "UI & hiệu năng" }, values: { en: "Figma, responsive design, web accessibility, Core Web Vitals", vi: "Figma, thiết kế responsive, khả năng tiếp cận web, Core Web Vitals" } },
      { label: { en: "Testing", vi: "Kiểm thử" }, values: { en: "Unit testing React components with Jest and React Testing Library", vi: "Kiểm thử đơn vị cho các thành phần React bằng Jest và React Testing Library" } },
      { label: { en: "APIs & state", vi: "API & trạng thái" }, values: "REST APIs, GraphQL, React Query, Redux, Zustand" },
      { label: { en: "Documentation", vi: "Tài liệu kỹ thuật" }, values: { en: "Technical design documents, API documentation, sequence diagrams and flowcharts", vi: "Tài liệu thiết kế kỹ thuật, tài liệu API, biểu đồ tuần tự và lưu đồ" } },
      { label: { en: "Tools & process", vi: "Công cụ & quy trình" }, values: "Git, CI/CD, Agile/Scrum" },
      { label: { en: "English", vi: "Tiếng Anh" }, values: { en: "Reading technical documentation and communicating at work", vi: "Đọc hiểu tài liệu kỹ thuật và giao tiếp trong công việc" } }
    ],
    experience: {
      Sphinx: {
        summary: { en: "Internal tools for VPBank staff handling notarization, court fees and document management.", vi: "Công cụ nội bộ hỗ trợ nhân viên VPBank xử lý nghiệp vụ công chứng, án phí và quản lý văn bản." },
        highlights: [
          { en: "Worked directly with the system analyst to clarify business rules and translate them into React and Angular features.", vi: "Làm việc trực tiếp với chuyên viên phân tích hệ thống để làm rõ quy tắc nghiệp vụ và triển khai các tính năng bằng React và Angular." },
          { en: "Built the notarization portal’s user interface and backend APIs, then tested and deployed the features I developed.", vi: "Xây dựng giao diện và API backend cho cổng công chứng, trực tiếp kiểm thử và triển khai các tính năng mình phụ trách." },
          { en: "Automated document numbering and alerted staff when cases qualified for a refund of court fee advances.", vi: "Tự động hóa việc cấp số văn bản và xây dựng công cụ cảnh báo hồ sơ đủ điều kiện hoàn tạm ứng án phí." }
        ],
        tags: ["React", "Angular", "Java Spring Boot", "ASP.NET"]
      },
      "Bino Media": {
        highlights: [
          { en: "Cut page load time by 30% and improved Core Web Vitals (LCP and CLS) through lazy loading, code splitting and image optimization.", vi: "Giảm 30% thời gian tải trang và cải thiện Core Web Vitals (LCP và CLS) nhờ tải theo nhu cầu, tách mã và tối ưu hình ảnh." },
          { en: "Integrated GraphQL APIs to keep data in sync across the React and Next.js frontend.", vi: "Tích hợp API GraphQL để đồng bộ dữ liệu trên giao diện React và Next.js." },
          { en: "Worked with product managers, backend engineers and QA to deliver features for the social platform.", vi: "Phối hợp với quản lý sản phẩm, kỹ sư backend và đội QA để phát triển và bàn giao tính năng cho nền tảng mạng xã hội." }
        ],
        tags: ["React", "Next.js", "TypeScript", "React Query", "Zustand", "GraphQL"]
      },
      "Iart Holding": {
        summary: { en: "A print-on-demand platform where merchants customize products and manage orders.", vi: "Nền tảng in theo yêu cầu giúp người bán tùy chỉnh sản phẩm và quản lý đơn hàng." },
        role: { en: "Frontend Engineer", vi: "Kỹ sư Frontend" },
        highlights: [
          { en: "Led frontend development and designed the React and Vue.js architecture for the merchant portal.", vi: "Dẫn dắt việc phát triển frontend và thiết kế kiến trúc React và Vue.js cho cổng quản lý của người bán." },
          { en: "Built a shared component library to keep product and order screens consistent.", vi: "Xây dựng thư viện thành phần giao diện dùng chung để duy trì tính nhất quán giữa các màn hình quản lý sản phẩm và đơn hàng." },
          { en: "Developed REST APIs and integrated them into the catalog and order management workflows.", vi: "Phát triển REST API và tích hợp vào quy trình quản lý danh mục sản phẩm và đơn hàng." }
        ],
        tags: ["Vue.js", "React", "REST APIs"]
      },
      "Alpha Block": {
        highlights: [
          { en: "Built wallet connection screens with React and Next.js and queried real-time blockchain data through GraphQL.", vi: "Xây dựng giao diện kết nối ví bằng React và Next.js, truy vấn dữ liệu blockchain theo thời gian thực qua GraphQL." },
          { en: "Developed reusable components across Web3 products and reduced initial load time with code splitting and lazy loading.", vi: "Phát triển các thành phần dùng chung cho nhiều sản phẩm Web3 và giảm thời gian tải ban đầu bằng cách tách mã và tải theo nhu cầu." }
        ],
        tags: ["React", "Next.js", "GraphQL", "MetaMask", "WalletConnect"]
      },
      Globits: {
        highlights: [
          { en: "Developed enterprise interfaces with AngularJS and React, building reusable UI components and REST APIs for internal applications.", vi: "Phát triển giao diện ứng dụng doanh nghiệp bằng AngularJS và React, xây dựng các thành phần giao diện dùng chung và REST API cho hệ thống nội bộ." },
          { en: "Investigated and fixed critical production issues to improve application reliability.", vi: "Phân tích và khắc phục các lỗi nghiêm trọng trên môi trường vận hành để cải thiện độ ổn định của ứng dụng." }
        ],
        tags: ["AngularJS", "React", "Angular", "REST APIs"]
      }
    },
    projects: {
      "https://studytoeic.vercel.app": {
        order: [1, 2],
        tags: ["Next.js", "App Router", "REST APIs"]
      }
    }
  },
  java: {
    role: { en: "Java Fullstack Engineer", vi: "Kỹ sư Java Fullstack" },
    summary: {
      en: "Fullstack Engineer with 5+ years of experience, including Java Spring Boot backend development for banking and enterprise systems. Currently working onsite at VPBank, building internal banking systems with Java Spring Boot, ASP.NET, and SQL Server.",
      vi: "Kỹ sư Fullstack với hơn 5 năm kinh nghiệm, trong đó có phát triển backend Java Spring Boot cho hệ thống ngân hàng và doanh nghiệp. Hiện đang làm onsite tại VPBank, phát triển các hệ thống nội bộ ngân hàng với Java Spring Boot, ASP.NET và SQL Server."
    },
    skillOrder: ["Backend", "Database", "Frontend", "State & data", "Tools & practices", "AI-assisted development"],
    skillValues: {
      Backend: "Java, Spring Boot, ASP.NET, Node.js, NestJS, REST APIs",
      Database: "SQL Server, MySQL, PostgreSQL, MongoDB"
    },
    experience: {
      Sphinx: {
        role: { en: "Fullstack Engineer (Java)", vi: "Kỹ sư Fullstack (Java)" },
        order: [1, 2, 3, 0, 4],
        tags: ["Java Spring Boot", "ASP.NET", "SQL Server", "SSDT", "React", "Angular"]
      },
      "Bino Media": { order: [1, 2] },
      "Iart Holding": { order: [1, 2] },
      "Alpha Block": { order: [2, 4, 3, 5] },
      Globits: {
        highlights: [
          { en: "Developed backend services for enterprise applications with Java Spring Boot.", vi: "Phát triển dịch vụ backend cho các ứng dụng doanh nghiệp bằng Java Spring Boot." },
          { en: "Built REST APIs on MySQL for internal business systems, with React and Angular frontends.", vi: "Xây dựng REST API trên MySQL cho hệ thống nghiệp vụ nội bộ, kèm giao diện React và Angular." },
          { en: "Improved system reliability and resolved critical production issues.", vi: "Nâng cao độ ổn định hệ thống và xử lý các sự cố production nghiêm trọng." }
        ],
        tags: ["Java Spring Boot", "REST APIs", "MySQL", "React", "Angular"]
      }
    }
  }
};

const variant = variants[document.documentElement.dataset.variant];
if (variant) {
  copy.en.role = variant.role.en;
  copy.vi.role = variant.role.vi;
  cvData.title = variant.role;
  cvData.summary = variant.summary;
  cvData.skills = variant.skills ?? variant.skillOrder.map((name) => cvData.skills.find((skill) => skill.label.en === name)).filter(Boolean)
    .map((skill) => variant.skillValues[skill.label.en] ? { ...skill, values: variant.skillValues[skill.label.en] } : skill);
  function customize(item, change) {
    if (!change) return item;
    const highlights = change.highlights || (change.order ? change.order.map((index) => item.highlights[index]).filter(Boolean) : item.highlights);
    return { ...item, ...(change.summary ? { summary: change.summary } : {}), ...(change.role ? { role: change.role } : {}), ...(change.tags ? { tags: change.tags } : {}), highlights };
  }
  cvData.experience = cvData.experience.map((item) => customize(item, variant.experience[item.company]));
  cvData.projects = cvData.projects.map((item) => customize(item, variant.projects?.[item.link]));
}

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};
let language = store.get("cv-language") === "vi" ? "vi" : "en";
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const localized = (value) => typeof value === "string" ? value : value[language];

function render() {
  const t = copy[language];
  document.documentElement.lang = language;
  if (variant === variants.frontend) {
    const name = cvData.name[language];
    document.getElementById("name").firstChild.textContent = name;
    document.querySelector(".brand span:last-child").textContent = name;
    document.querySelector(".brand").setAttribute("aria-label", language === "vi" ? "Trang chủ " + name : name + " home");
    document.querySelector(".toolbar").setAttribute("aria-label", language === "vi" ? "Tùy chọn trang" : "Page controls");
    document.querySelector(".contact-card").setAttribute("aria-label", language === "vi" ? "Thông tin liên hệ" : "Contact details");
    document.getElementById("language-toggle").setAttribute("aria-label", language === "vi" ? "Chuyển sang tiếng Anh" : "Switch to Vietnamese");
    applyTheme(document.documentElement.dataset.theme);
  }
  document.title = `${cvData.name[language]} — ${t.role}`;
  document.querySelector('meta[name="description"]').content = cvData.summary[language];
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t[element.dataset.i18n]; });
  document.querySelectorAll('[data-field="summary"]').forEach((element) => { element.textContent = cvData.summary[language]; });
  document.getElementById("language-toggle").textContent = language === "en" ? "VI" : "EN";
  const tags = (list) => `<div class="tag-list">${list.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}</div>`;
  const bullets = (list) => `<ul class="highlights">${list.map((point) => `<li>${esc(localized(point))}</li>`).join("")}</ul>`;
  document.getElementById("experience-list").innerHTML = cvData.experience.map((item) => `<article class="experience-item"><div class="experience-top"><h3>${esc(item.company)}</h3><span class="experience-date">${esc(localized(item.date).replace("Present", t.period))}</span></div><p class="experience-role">${esc(localized(item.role))}</p><p class="context">${esc(localized(item.context))}${item.team ? ` · ${esc(t.team.replace("{n}", item.team))}` : ""}</p><p class="summary">${esc(localized(item.summary))}</p>${bullets(item.highlights)}${tags(item.tags)}</article>`).join("");
  document.getElementById("project-list").innerHTML = cvData.projects.map((item) => `<article class="project-card"><div class="project-header"><div><h3>${esc(localized(item.name))}</h3>${item.date ? `<span class="project-date">${esc(item.date)}</span>` : ""}</div>${item.link ? `<a class="project-link" href="${esc(item.link)}" target="_blank" rel="noreferrer">${esc(new URL(item.link).host)} ↗</a>` : ""}</div><p class="summary">${esc(localized(item.summary))}</p>${bullets(item.highlights)}<p class="card-label">${esc(t.tech)}</p>${tags(item.tags)}</article>`).join("");
  document.getElementById("skills-list").innerHTML = cvData.skills.map((item) => `<div class="skill-group${item.featured ? " skill-group-featured" : ""}"><strong>${esc(localized(item.label))}</strong>${Array.isArray(item.values) ? `<span class="skill-tags">${item.values.map((value) => `<span class="tag">${esc(value)}</span>`).join("")}</span>` : `<span>${esc(localized(item.values))}</span>`}</div>`).join("");
  document.getElementById("education-list").innerHTML = cvData.education.map((item) => `<article class="education-item"><h3>${esc(localized(item.school))}</h3><p>${esc(localized(item.degree))}</p><p>${esc(item.date)}</p></article>`).join("");
  document.getElementById("structured-data").textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: cvData.name[language], jobTitle: t.role, email: `mailto:${cvData.email}`, telephone: cvData.phone, address: { "@type": "PostalAddress", addressLocality: localized(cvData.location), addressCountry: "VN" }, sameAs: [cvData.linkedin], alumniOf: cvData.education.map((item) => ({ "@type": "CollegeOrUniversity", name: localized(item.school) })) });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = document.getElementById("theme-toggle");
  const vi = variant === variants.frontend && language === "vi";
  const label = vi
    ? (theme === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối")
    : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  toggle.setAttribute("aria-label", label);
  if (variant === variants.frontend) toggle.title = label;
  document.getElementById("theme-icon").textContent = theme === "dark" ? "☼" : "◐";
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#111714" : "#f5f6f4";
}
const savedTheme = store.get("cv-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : (prefersDark ? "dark" : "light"));
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  store.set("cv-theme", next);
});
document.getElementById("language-toggle").addEventListener("click", () => {
  language = language === "en" ? "vi" : "en";
  store.set("cv-language", language);
  render();
});
document.getElementById("print-button").addEventListener("click", () => window.print());
document.getElementById("year").textContent = new Date().getFullYear();
render();
