const cvData = {
  name: { en: "Vu Van Duc", vi: "Vũ Văn Đức" },
  title: { en: "Fullstack Engineer", vi: "Kỹ sư Fullstack" },
  email: "vanducv739@gmail.com",
  phone: "+84345329573",
  location: { en: "Hanoi, Vietnam", vi: "Hà Nội, Việt Nam" },
  linkedin: "https://www.linkedin.com/in/v%C5%A9-v%C4%83n-%C4%91%E1%BB%A9c-8ba8891a0/",
  summary: {
    en: "Fullstack Engineer with 5+ years of experience building web applications across banking, e-commerce, and Web3. Currently working onsite at VPBank, developing banking features with Java Spring Boot, Node.js, ASP.NET, React, and Angular.",
    vi: "Kỹ sư Fullstack với hơn 5 năm kinh nghiệm phát triển ứng dụng web trong lĩnh vực ngân hàng, thương mại điện tử và Web3. Hiện làm việc trực tiếp tại VPBank, phát triển các tính năng nghiệp vụ ngân hàng với Java Spring Boot, Node.js, ASP.NET, React và Angular."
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
    { label: { en: "Languages", vi: "Ngôn ngữ" }, values: "Java, JavaScript (ES6+), TypeScript, SQL" },
    { label: { en: "Backend", vi: "Backend" }, values: "Java Spring Boot, Node.js, NestJS, ASP.NET" },
    { label: { en: "Frontend", vi: "Frontend" }, values: "React, Next.js, Vue.js, Angular, AngularJS, HTML5, CSS3" },
    { label: { en: "API & integration", vi: "API & tích hợp" }, values: "RESTful APIs, GraphQL" },
    { label: { en: "Databases", vi: "Cơ sở dữ liệu" }, values: "PostgreSQL, MySQL, SQL Server, MongoDB" },
    { label: { en: "State management", vi: "Quản lý trạng thái" }, values: "Redux, React Query, Zustand" },
    { label: { en: "Testing", vi: "Kiểm thử" }, values: { en: "Jest, React Testing Library, unit testing", vi: "Jest, React Testing Library, kiểm thử đơn vị" } },
    { label: { en: "DevOps & tools", vi: "DevOps & công cụ" }, values: "Docker, Git, CI/CD, GitHub Actions" },
    { label: { en: "Practices", vi: "Quy trình & kỹ thuật" }, values: { en: "Agile/Scrum, technical documentation, performance optimization", vi: "Agile/Scrum, viết tài liệu kỹ thuật, tối ưu hiệu năng" } },
    { label: { en: "AI-assisted development", vi: "Phát triển với AI" }, values: "Claude Code, Codex, Cursor, Gemini" }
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
      en: "Frontend Engineer with 5+ years of experience building web applications. At VPBank, I develop React and Angular interfaces for banking staff, from requirements analysis through release. I previously led frontend architecture at Iart Holding and cut page load time by 30% at Bino Media.",
      vi: "Kỹ sư Frontend với hơn 5 năm kinh nghiệm phát triển ứng dụng web. Tại VPBank, tôi xây dựng giao diện React và Angular cho nhân viên ngân hàng, từ phân tích yêu cầu đến triển khai. Trước đó, tôi chủ trì thiết kế kiến trúc frontend tại Iart Holding và giảm 30% thời gian tải trang tại Bino Media."
    },
    skills: [
      { label: { en: "Languages", vi: "Ngôn ngữ" }, values: "JavaScript (ES6+), TypeScript, HTML5, CSS3, SCSS" },
      { label: { en: "Frameworks & libraries", vi: "Framework & thư viện" }, values: "React, Next.js, Vue.js, Angular, AngularJS, jQuery, Bootstrap" },
      { label: { en: "UI & performance", vi: "UI & hiệu năng" }, values: { en: "Figma wireframes, responsive design, web accessibility, Core Web Vitals", vi: "Wireframe trên Figma, thiết kế responsive, khả năng tiếp cận web, Core Web Vitals" } },
      { label: { en: "Architecture", vi: "Kiến trúc" }, values: { en: "Frontend architecture, shared UI component libraries", vi: "Kiến trúc frontend, thư viện thành phần giao diện dùng chung" } },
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
          { en: "Built screens for staff to process notarization cases, integrated the backend APIs and handled testing and deployment.", vi: "Xây dựng màn hình xử lý hồ sơ công chứng cho nhân viên ngân hàng, tích hợp API và trực tiếp kiểm thử, triển khai tính năng." },
          { en: "Automated document numbering and alerted staff when cases qualified for a refund of court fee advances.", vi: "Tự động hóa việc cấp số văn bản và xây dựng công cụ cảnh báo hồ sơ đủ điều kiện hoàn tạm ứng án phí." }
        ],
        tags: ["React", "Angular", "Java Spring Boot", "Node.js", "ASP.NET"]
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
          { en: "Connected catalog and order screens to Node.js REST APIs so merchants could manage products and orders in one portal.", vi: "Tích hợp REST API của hệ thống Node.js để người bán quản lý sản phẩm và đơn hàng trên cùng một cổng." }
        ],
        tags: ["Vue.js", "React", "REST APIs", "Node.js"]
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
      en: "Java Fullstack Engineer with 5+ years of experience building web applications for banking, e-commerce and enterprise systems. I build REST APIs with Spring Boot and work with PostgreSQL and SQL Server. At VPBank, I develop internal banking services from requirements analysis through JUnit testing and deployment.",
      vi: "Kỹ sư Java Fullstack với hơn 5 năm kinh nghiệm phát triển ứng dụng web cho ngân hàng, thương mại điện tử và doanh nghiệp. Tôi xây dựng REST API bằng Spring Boot và làm việc với PostgreSQL và SQL Server. Tại VPBank, tôi phát triển dịch vụ nội bộ từ phân tích yêu cầu đến kiểm thử bằng JUnit và triển khai."
    },
    skills: [
      { label: { en: "Backend", vi: "Backend" }, values: "Java, Spring Boot, JPA, Hibernate, Spring Security, JWT" },
      { label: { en: "APIs", vi: "API" }, values: "REST APIs, Swagger/OpenAPI, GraphQL" },
      { label: { en: "Databases", vi: "Cơ sở dữ liệu" }, values: "PostgreSQL, SQL Server, MySQL, MongoDB, Redis" },
      { label: { en: "SQL", vi: "SQL" }, values: { en: "Query optimization, transaction management, batch inserts, SQL Server jobs", vi: "Tối ưu truy vấn, quản lý giao dịch, ghi dữ liệu hàng loạt, tác vụ SQL Server" } },
      { label: { en: "DevOps & tools", vi: "DevOps & công cụ" }, values: "Maven, Gradle, Git, Docker, CI/CD, GitHub Actions, SSDT" },
      { label: { en: "Frontend", vi: "Frontend" }, values: "JavaScript, TypeScript, React, Angular, AngularJS, Vue.js, Next.js" },
      { label: { en: "Testing", vi: "Kiểm thử" }, values: "JUnit, Jest, React Testing Library" },
      { label: { en: "Documentation", vi: "Tài liệu kỹ thuật" }, values: { en: "Technical designs, API documentation, sequence diagrams, flowcharts", vi: "Tài liệu thiết kế kỹ thuật, tài liệu API, biểu đồ tuần tự, lưu đồ" } },
      { label: { en: "English", vi: "Tiếng Anh" }, values: { en: "Technical reading and workplace communication", vi: "Đọc hiểu tài liệu kỹ thuật và giao tiếp trong công việc" } }
    ],
    experience: {
      Sphinx: {
        summary: { en: "Internal systems for VPBank staff handling notarization, court fee refunds and document management.", vi: "Hệ thống nội bộ phục vụ nhân viên VPBank xử lý hồ sơ công chứng, hoàn tạm ứng án phí và quản lý văn bản." },
        highlights: [
          { en: "Built Java services with Spring Boot and used JPA and Hibernate to read and write banking records in SQL Server.", vi: "Phát triển dịch vụ Java bằng Spring Boot, sử dụng JPA và Hibernate để truy vấn và cập nhật dữ liệu nghiệp vụ trên SQL Server." },
          { en: "Secured API endpoints with Spring Security and JWT and documented them with Swagger/OpenAPI.", vi: "Bảo vệ các API bằng Spring Security và JWT, viết tài liệu API bằng Swagger/OpenAPI." },
          { en: "Built the notarization portal’s APIs and the screens staff use to process cases. Automated document numbering in the bank’s document management system.", vi: "Xây dựng API và màn hình xử lý hồ sơ cho cổng công chứng. Tự động hóa việc cấp số văn bản trong hệ thống quản lý văn bản của ngân hàng." },
          { en: "Translated refund eligibility rules into automated checks that flag cases for staff review.", vi: "Chuyển các điều kiện hoàn tạm ứng án phí thành quy tắc kiểm tra tự động để cảnh báo nhân viên khi có hồ sơ đủ điều kiện." },
          { en: "Used SQL Server Data Tools (SSDT) to build data processing jobs that supply other banking systems with the records they need.", vi: "Dùng SQL Server Data Tools (SSDT) để xây dựng các tác vụ xử lý dữ liệu trên SQL Server phục vụ các hệ thống nghiệp vụ khác." },
          { en: "Clarified business rules with VPBank’s system analyst, wrote JUnit tests and deployed the features I developed.", vi: "Làm rõ quy tắc nghiệp vụ với chuyên viên phân tích hệ thống của VPBank, viết kiểm thử bằng JUnit và triển khai các tính năng mình phụ trách." }
        ],
        tags: ["Java Spring Boot", "SQL Server", "Redis", "SSDT", "Maven", "Gradle", "Node.js", "ASP.NET", "React", "Angular"]
      },
      "Bino Media": {
        summary: { en: "Social platform with content feeds and real-time discussions.", vi: "Nền tảng mạng xã hội có bảng tin và thảo luận theo thời gian thực." },
        order: [1, 2]
      },
      "Iart Holding": {
        summary: { en: "Led full-stack development of a print-on-demand merchant portal.", vi: "Dẫn dắt phát triển cả frontend và backend cho cổng bán hàng của nền tảng in theo yêu cầu." },
        highlights: [
          { en: "Designed and implemented Node.js REST APIs for product and order management.", vi: "Thiết kế và triển khai REST API bằng Node.js để quản lý sản phẩm và đơn hàng." },
          { en: "Designed the React and Vue.js frontend architecture and built shared components for the catalog and order screens.", vi: "Thiết kế kiến trúc frontend với React và Vue.js, xây dựng các thành phần giao diện dùng chung cho màn hình quản lý danh mục và đơn hàng." }
        ],
        tags: ["Node.js", "REST APIs", "React", "Vue.js"]
      },
      "Alpha Block": {
        summary: { en: "Built NestJS services to process blockchain data for Web3 applications.", vi: "Xây dựng dịch vụ NestJS xử lý dữ liệu blockchain cho các ứng dụng Web3." },
        highlights: [
          { en: "Indexed blockchain data with SubQuery and exposed real-time updates through GraphQL.", vi: "Lập chỉ mục dữ liệu blockchain bằng SubQuery và cung cấp dữ liệu cập nhật theo thời gian thực qua GraphQL." },
          { en: "Reduced load times by optimizing database queries and backend code and loading frontend components on demand.", vi: "Rút ngắn thời gian tải bằng cách tối ưu truy vấn cơ sở dữ liệu, mã backend và tải các thành phần giao diện khi cần." }
        ],
        tags: ["NestJS", "PostgreSQL", "GraphQL", "SubQuery", "React", "Next.js"]
      },
      Globits: {
        summary: { en: "Java backend and web interfaces for enterprise reporting, data management and workflow automation.", vi: "Phát triển backend Java và giao diện web cho các hệ thống báo cáo, quản lý dữ liệu và tự động hóa quy trình doanh nghiệp." },
        highlights: [
          { en: "Built REST APIs with Java and Spring Boot, using JPA and Hibernate to query and update MySQL records.", vi: "Xây dựng REST API bằng Java và Spring Boot, sử dụng JPA và Hibernate để truy vấn và cập nhật dữ liệu trên MySQL." },
          { en: "Used Spring Security and JWT to authenticate API requests and wrote JUnit tests for backend services.", vi: "Xác thực yêu cầu gọi API bằng Spring Security và JWT, viết kiểm thử cho dịch vụ backend bằng JUnit." },
          { en: "Documented APIs with Swagger/OpenAPI and integrated them with React, Angular and AngularJS components.", vi: "Viết tài liệu API bằng Swagger/OpenAPI và tích hợp API với các thành phần giao diện React, Angular và AngularJS." },
          { en: "Diagnosed and fixed critical production issues in the internal applications.", vi: "Phân tích nguyên nhân và khắc phục các lỗi nghiêm trọng trên hệ thống nghiệp vụ đang vận hành." }
        ],
        tags: ["Java Spring Boot", "REST APIs", "MySQL", "Redis", "Maven", "Gradle", "React", "Angular", "AngularJS"]
      }
    },
    projects: {
      "https://studytoeic.vercel.app": {
        summary: { en: "Timed TOEIC practice exams with automatic scoring and answer review.", vi: "Nền tảng luyện thi TOEIC có tính giờ, chấm điểm tự động và cho phép xem lại từng câu trả lời." },
        highlights: [
          { en: "Designed NestJS REST APIs for exams and learning progress. Scoped result queries to the signed-in learner’s submissions.", vi: "Thiết kế REST API bằng NestJS để quản lý bài thi và tiến độ học. Giới hạn truy cập để người học chỉ xem được kết quả của chính mình." },
          { en: "Saved each result and batch-inserted its answers in one PostgreSQL transaction so a failed write rolled back the entire submission.", vi: "Lưu kết quả và ghi hàng loạt câu trả lời trong cùng một giao dịch PostgreSQL để hoàn tác toàn bộ lần nộp bài nếu một bước ghi thất bại." },
          { en: "Containerized the application and database with Docker for deployment.", vi: "Đóng gói ứng dụng và cơ sở dữ liệu bằng Docker để triển khai." }
        ],
        tags: ["NestJS", "REST APIs", "PostgreSQL", "Docker", "Next.js", "Django Admin"]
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
  cvData.skills = variant.skills;
  function customize(item, change) {
    if (!change) return item;
    const highlights = change.highlights || (change.order ? change.order.map((index) => item.highlights[index]).filter(Boolean) : item.highlights);
    return { ...item, ...(change.summary ? { summary: change.summary } : {}), ...(change.role ? { role: change.role } : {}), ...(change.tags ? { tags: change.tags } : {}), highlights };
  }
  cvData.experience = cvData.experience.map((item) => customize(item, variant.experience[item.company]));
  cvData.projects = cvData.projects.map((item) => customize(item, variant.projects?.[item.link]));
} else {
  // The default page is /fullstack/. Keep the indexed bullets used by the other variants intact.
  const roles = {
    Sphinx: {
      summary: {
        en: "I develop backend services and staff-facing web applications for VPBank’s legal and document workflows.",
        vi: "Tôi phát triển dịch vụ backend và ứng dụng web nội bộ phục vụ nghiệp vụ pháp lý và quản lý văn bản tại VPBank."
      },
      tags: ["Java Spring Boot", "Node.js", "ASP.NET", "React", "Angular", "SQL Server", "SSDT"],
      highlights: [
        { en: "Worked directly with the bank’s system analyst to clarify business rules and took responsibility for development, testing and deployment.", vi: "Trực tiếp làm rõ quy tắc nghiệp vụ với chuyên viên phân tích hệ thống của ngân hàng và chịu trách nhiệm phát triển, kiểm thử, triển khai tính năng." },
        { en: "Developed the APIs and case-processing screens for VPBank’s notarization portal.", vi: "Phát triển API và các màn hình xử lý hồ sơ cho cổng công chứng của VPBank." },
        { en: "Automated eligibility checks for court fee refunds and flagged qualifying cases for staff review.", vi: "Tự động kiểm tra điều kiện hoàn tạm ứng án phí và cảnh báo để nhân viên rà soát hồ sơ đủ điều kiện." },
        { en: "Built a document management module that automatically assigns document numbers.", vi: "Xây dựng phân hệ quản lý văn bản với chức năng tự động cấp số văn bản." },
        { en: "Used SQL Server Data Tools (SSDT) to build SQL Server jobs that prepare data for other banking systems.", vi: "Dùng SQL Server Data Tools (SSDT) để xây dựng các tác vụ xử lý dữ liệu trên SQL Server phục vụ các hệ thống nghiệp vụ khác." }
      ]
    },
    "Bino Media": {
      summary: { en: "Developed React and Next.js features for a social platform with content feeds and real-time discussions.", vi: "Phát triển giao diện React và Next.js cho nền tảng mạng xã hội có bảng tin và thảo luận theo thời gian thực." },
      highlights: variants.frontend.experience["Bino Media"].highlights
    },
    "Iart Holding": {
      summary: { en: "Led full-stack development of a portal where merchants customize print-on-demand products and manage orders.", vi: "Dẫn dắt phát triển cả frontend và backend cho cổng bán hàng, nơi người bán tùy chỉnh sản phẩm in theo yêu cầu và quản lý đơn hàng." },
      highlights: [
        { en: "Defined the frontend architecture for the merchant portal using React and Vue.js.", vi: "Chủ trì thiết kế kiến trúc frontend cho cổng bán hàng bằng React và Vue.js." },
        { en: "Built a shared UI component library to keep the product catalog and order management screens consistent.", vi: "Xây dựng thư viện thành phần giao diện dùng chung để giữ tính nhất quán giữa các màn hình quản lý danh mục sản phẩm và đơn hàng." },
        { en: "Designed and implemented REST APIs in Node.js and integrated them into product and order management workflows.", vi: "Thiết kế và triển khai REST API bằng Node.js, tích hợp vào quy trình quản lý sản phẩm và đơn hàng." }
      ]
    },
    "Alpha Block": {
      summary: { en: "Built Web3 applications connecting React and Next.js interfaces to wallet providers and indexed blockchain data.", vi: "Phát triển ứng dụng Web3 kết nối giao diện React và Next.js với ví điện tử và dữ liệu blockchain đã lập chỉ mục." },
      highlights: [
        { en: "Designed NestJS services to process blockchain data and integrate APIs.", vi: "Thiết kế các dịch vụ NestJS để xử lý dữ liệu blockchain và tích hợp API." },
        { en: "Indexed on-chain data with SubQuery and queried it through GraphQL for real-time updates.", vi: "Dùng SubQuery để lập chỉ mục dữ liệu trên chuỗi và truy vấn qua GraphQL để cập nhật theo thời gian thực." },
        { en: "Cut load time by about 30% by optimizing database queries and backend code, splitting frontend bundles and loading components on demand.", vi: "Giảm khoảng 30% thời gian tải bằng cách tối ưu truy vấn cơ sở dữ liệu và mã backend, tách gói JavaScript và tải thành phần giao diện khi cần." },
        { en: "Integrated MetaMask and WalletConnect and built reusable UI components across multiple Web3 products.", vi: "Tích hợp MetaMask và WalletConnect, xây dựng các thành phần giao diện dùng chung cho nhiều sản phẩm Web3." }
      ]
    },
    Globits: {
      summary: { en: "Developed internal applications for reporting, data management and workflow automation.", vi: "Phát triển ứng dụng nội bộ phục vụ báo cáo, quản lý dữ liệu và tự động hóa quy trình." },
      highlights: [
        { en: "Built Spring Boot REST APIs backed by MySQL and reusable interfaces in React and Angular.", vi: "Xây dựng REST API với Spring Boot và MySQL cùng các thành phần giao diện dùng chung bằng React và Angular." },
        { en: "Investigated and fixed critical production issues in internal business applications.", vi: "Phân tích và khắc phục các sự cố nghiêm trọng trên hệ thống nghiệp vụ đang vận hành." }
      ]
    }
  };
  cvData.experience = cvData.experience.map(item => ({ ...item, ...roles[item.company] }));
  const toeic = cvData.projects.find(item => item.link === "https://studytoeic.vercel.app");
  if (toeic) {
    toeic.summary = { en: "Built a TOEIC practice platform with timed exams, automatic scoring and a review of each answer.", vi: "Xây dựng nền tảng luyện thi TOEIC có tính giờ, chấm điểm tự động và cho phép xem lại từng câu trả lời." };
    toeic.highlights = [
      { en: "Used a single PostgreSQL transaction to save each exam result and batch-insert its answers, so a failed write rolls back the entire submission.", vi: "Lưu kết quả thi và ghi hàng loạt câu trả lời trong cùng một giao dịch PostgreSQL. Nếu một bước ghi thất bại, toàn bộ giao dịch được hoàn tác." },
      { en: "Scoped NestJS result queries to the signed-in learner and returned a question-by-question comparison with the answer key.", vi: "Giới hạn truy vấn kết quả trong NestJS theo tài khoản đang đăng nhập và trả về phần đối chiếu từng câu với đáp án đúng." },
      { en: "Built the exam interface with the Next.js App Router and integrated Django Admin for content and user management.", vi: "Xây dựng giao diện thi bằng Next.js App Router và tích hợp Django Admin để quản lý nội dung và người dùng." }
    ];
  }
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
  if (variant) {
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
  const vi = Boolean(variant) && language === "vi";
  const label = vi
    ? (theme === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối")
    : (theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  toggle.setAttribute("aria-label", label);
  if (variant) toggle.title = label;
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
