import './style.css';
import SmoothScroll from 'smooth-scroll';

/**
 * Инициализация плавной прокрутки по якорным ссылкам
 */
function initSmoothScroll(): void {
  new SmoothScroll('a[href*="#"]', {
    speed: 800,
    easing: 'easeInOutCubic',
  });
}

type Lang = 'en' | 'ru';

const STORAGE_KEY = 'cv_lang';

const translations: Record<Lang, Record<string, string>> = {
  en: {
    hero_role: 'ML/DL Developer, Data Scientist',
    nav_home: 'HOME',
    nav_about: 'ABOUT ME',
    nav_resume: 'RESUME',
    nav_publications: 'PUBLICATIONS',
    nav_patents: 'PATENTS',
    nav_projects: 'MY PROJECTS VIDEOS',
    nav_contact: 'CONTACT',
    about_title: 'WHO AM I?',
    about_text:
      'As an accomplished Team Lead in LLM/NLP with a decade of Data Science expertise, I bring a balanced mastery of classic machine learning, advanced recommendation systems, and the latest generative AI (GenAI) and large language model (LLM) technologies. My career is marked by the development of foundational ML solutions and trailblazing applications in GenAI, consistently delivering high-impact, data-driven insights and fostering personalized user engagement. I excel at leading and mentoring cross-functional teams, driving innovation, and harnessing state-of-the-art technologies to achieve transformative outcomes in NLP and beyond.',
    about_focus_title: 'Core Focus Areas',
    about_focus_1: 'LLM/NLP strategy and team leadership',
    about_focus_2: 'Multi-agent systems and workflow orchestration',
    about_focus_3: 'Enterprise RAG, search, and guardrails',
    about_focus_4: 'MLOps, CI/CD, Kubernetes, and observability',
    about_focus_5: 'Speech AI and document automation',
    about_focus_6: 'Recommendations and data-driven decision systems',
    resume_experience_title: 'My Experiences',
    skills_title: 'Core Skills',
    skill1_title: 'Leadership & Delivery',
    skill1_body:
      '<ul><li>Team leadership, mentoring, hiring, and performance management.</li><li>Roadmapping, stakeholder alignment, and cross-functional delivery.</li><li>Project governance, risk management, and communication with executive stakeholders.</li></ul>',
    skill2_title: 'LLM/NLP & GenAI',
    skill2_body:
      '<ul><li>Design and delivery of production-grade LLM/NLP solutions for enterprise workflows.</li><li>Prompt engineering, multi-agent design, evaluation loops, and guardrails.</li><li>Speech AI pipelines: transcription, summarization, and action extraction.</li></ul>',
    skill3_title: 'RAG, Search & Recommendations',
    skill3_body:
      '<ul><li>Enterprise RAG systems with retrieval tuning and quality control.</li><li>Vector search and catalog normalization using Milvus and embeddings.</li><li>Recommendation systems for reporting and procurement prioritization.</li></ul>',
    skill4_title: 'MLOps & Platform Engineering',
    skill4_body:
      '<ul><li>Microservices architecture, CI/CD, Docker, Kubernetes, and observability.</li><li>Model/data versioning, feature stores, monitoring, and incident response.</li><li>Reliable production operations under SLO/SLA constraints.</li></ul>',
    skill5_title: 'Architecture & Integrations',
    skill5_body:
      '<ul><li>End-to-end workflow orchestration: BPMN to executable pipelines.</li><li>Event-driven systems with auditability and traceability.</li><li>Enterprise integrations: ERP, ECM, HelpDesk, Jira/Service Desk, CRM.</li></ul>',
    skill6_title: 'Core Stack',
    skill6_body:
      '<ul><li>Python, SQL, FastAPI, LangGraph, PyTorch, TensorFlow.</li><li>PostgreSQL, Redis, Milvus, Airflow, Celery.</li><li>Prometheus/Grafana, GitLab CI/GitHub Actions, Linux, REST APIs.</li></ul>',
    education_title: 'Education',
    edu1_title: '<span>1999 - 2004</span> Finance and Credit',
    edu1_body:
      '<p><strong>Novosibirsk State University of Economics and Management (NSUEM)</strong></p><p>Finance and Credit, Diploma with honours</p>',
    edu2_title: '<span>2017</span> Machine Learning Specialization',
    edu2_body:
      '<p><strong>Stanford University (Online)</strong></p><p>Completed advanced machine learning coursework focused on core algorithms, model evaluation, and practical implementation.</p>',
    publications_title: 'Publications',
    pub1_title:
      '<span>2025</span> Using Machine Learning for the Discovery and Development of Multitarget Flavonoid-Based Functional Products in MASLD',
    pub1_body:
      '<p><strong>Molecules</strong>, 2025, 30(21), 4159 · Oct 22, 2025</p><p><a href="https://www.mdpi.com/1420-3049/30/21/4159" target="_blank" rel="noopener noreferrer">https://www.mdpi.com/1420-3049/30/21/4159</a></p>',
    pub2_title:
      '<span>2025</span> Development of a Predictive Model for the Biological Activity of Food and Microbial Metabolites Toward Estrogen Receptor Alpha (ERα) Using Machine Learning',
    pub2_body:
      '<p><strong>Big Data and Cognitive Computing</strong>, 2025, 9(4), 86 · Apr 1, 2025</p><p><a href="https://www.mdpi.com/2504-2289/9/4/86" target="_blank" rel="noopener noreferrer">https://www.mdpi.com/2504-2289/9/4/86</a></p>',
    pub3_title:
      '<span>2025</span> Using Neural Networks to Forecast the Metabolic Profile of Food Products',
    pub3_body:
      '<p><strong>Engineering and Technology of Food Production</strong>, Proceedings of the 16th International Scientific and Technical Conference, Mogilev, 2025</p><p>Publisher: Belarusian State University of Food and Chemical Technologies, Mogilev</p><p><a href="https://www.elibrary.ru/mvbmef" target="_blank" rel="noopener noreferrer">https://www.elibrary.ru/mvbmef</a></p>',
    pub4_title:
      '<span>2024</span> Development of a Method for Designing Personalized Nutrition Plans Based on Metagenomic Analysis of Human Microbiota',
    pub4_body:
      '<p><strong>Trajectories of Technological Development</strong>, ISSN: 2782-3555 · Oct 1, 2024</p><p><a href="https://www.elibrary.ru/cmrrpp" target="_blank" rel="noopener noreferrer">https://www.elibrary.ru/cmrrpp</a></p>',
    pub5_title:
      '<span>2024</span> Transforming Nutrition and Food Quality Through Artificial Intelligence: Current Trends and Future Perspectives',
    pub5_body:
      '<p><strong>Plekhanov Russian University of Economics</strong> · Mar 19, 2024</p><p><a href="https://www.elibrary.ru/wvsmdm" target="_blank" rel="noopener noreferrer">https://www.elibrary.ru/wvsmdm</a></p>',
    patents_title: 'Patents',
    patent1_title: '<span>2024</span> State Registration Certificate for Software',
    patent1_body:
      '<p><strong>State registration certificate for software:</strong> No. 2024685159</p><p><strong>Program title:</strong> Digital Advisor for Urea Production in the Urea Synthesis Unit.</p>',
    exp1_title: '<span>Feb 2024 - Present</span> LLM/NLP Team Lead',
    exp1_body:
      '<p>Leading the LLM/NLP direction end-to-end, from concept to production.</p><ul><li><strong>Multi-agent platforms:</strong> designed and launched systems on LangGraph/A2A Bridge with state machines, agent roles, escalation policies, and observability.</li><li><strong>Enterprise RAG:</strong> delivered chatbot solutions integrated with ERP/ECM/HelpDesk, including guardrails, quality evaluation (RAG-ASQA/vector metrics), and production monitoring.</li><li><strong>Intelligent search:</strong> built Milvus-based vector indexing for precise matching of KSR/OZM item names in procurement and warehouse workflows.</li><li><strong>Document automation:</strong> extracted structured data from PDF/Word and generated management-grade Excel reports with traceability and validation.</li><li><strong>Speech AI:</strong> implemented Zoom call transcription and auto-summaries (decisions/actions) with Jira/CRM task generation.</li><li><strong>HelpDesk automation:</strong> deployed request classification, smart routing, and ticket auto-creation (Jira/Service Desk) under SLO/SLA constraints.</li><li><strong>Recommendation systems:</strong> launched smart recommendations for reporting and procurement prioritization.</li><li><strong>Workflow orchestration:</strong> transformed end-to-end business processes (BPMN to executable pipelines) with event-driven architecture and auditability.</li><li><strong>Infrastructure:</strong> microservices, CI/CD, containerization, Kubernetes, and MLOps (data/model versioning, feature store, monitoring).</li></ul>',
    exp1_meta:
      '<b>EuroChem</b><br>Full-time · 2 yrs 11 mos<br>Remote<br><b>Role:</b> LLM/NLP Team Lead<br><b>Period:</b> Feb 2024 - Present · 2 yrs 1 mo',
    exp2_title: '<span>Apr 2023 - Feb 2024</span> Senior Data Scientist',
    exp2_body:
      '<p>Developed the "Digital Advisor for Urea Production" (state registration No. 2024685159), an ML-based advisor for stabilizing and optimizing urea workshop operations in highly automated production lines.</p><p>The solution was designed for facilities with at least one year of historical process data and one-minute granularity.</p><p><strong>Program outcomes:</strong></p><ul><li>stabilized and optimized urea synthesis mode, increasing specific output by <strong>1.5%</strong>;</li><li>enabled real-time forecasting and optimization of key process parameters to improve output and reduce ammonia consumption;</li><li>implemented boundary-aware control logic for technological operating limits (NTR), preventing threshold violations.</li></ul><p>Presented implementation results at the 2nd Federal Forum "Digital Chemistry".</p>',
    exp2_meta:
      '<b>EuroChem</b><br>Full-time · 11 mos<br>Moscow, Russia<br><b>Role:</b> Senior Data Scientist<br><b>Period:</b> Apr 2023 - Feb 2024',
    exp3_title: '<span>Jul 2021 - Apr 2023</span> Senior Data Scientist',
    exp3_body:
      '<p><strong>NutriTech (nGENE.io)</strong> Contract · Israel · Hybrid</p><p><strong>Key achievements and technologies:</strong></p><ul><li><strong>Intelligent platform:</strong> built the nGENE platform for personalized nutrition planning based on genomic and gene-expression analysis using a proprietary methodology.</li><li><strong>Application core:</strong> Django.</li><li><strong>Containerization:</strong> Docker.</li><li><strong>Data storage and caching:</strong> PostgreSQL, Redis.</li><li><strong>Orchestration and proxy:</strong> Traefik.</li><li><strong>Task management:</strong> Celery, Flower.</li><li><strong>ML frameworks:</strong> PyTorch, TensorFlow, Keras.</li><li><strong>Methods:</strong> NLP (WordCloud, NLTK), KMeans clustering, PCA dimensionality reduction, GNNs, T5/Transformers, RandomForestClassifier, XGBClassifier.</li></ul>',
    exp3_meta:
      '<b>NutriTech (nGENE.io)</b><br>Contract · 1 yr 10 mos<br>Israel · Hybrid<br><b>Role:</b> Senior Data Scientist<br><b>Period:</b> Jul 2021 - Apr 2023',
    exp4_title: '<span>Jun 2020 - Dec 2022</span> Senior Data Scientist',
    exp4_body:
      '<p><strong>Manitorium</strong> Full-time · Israel · Remote</p><p><strong>Key achievements:</strong></p><ul><li><strong>Continuity of analytics:</strong> planned and executed a full data migration that kept analytical systems running without interruption in a distributed setup.</li><li><strong>Market intelligence:</strong> identified hidden patterns in the data, improving understanding of market dynamics and decision quality for investments.</li><li><strong>Price-trend forecasting:</strong> developed a classification model combining technical, fundamental, and semantic signals, significantly improving recommendation accuracy and adaptability.</li></ul>',
    exp4_meta:
      '<b>Manitorium</b><br>Full-time · 2 yrs 7 mos<br>Israel · Remote<br><b>Role:</b> Senior Data Scientist<br><b>Period:</b> Jun 2020 - Dec 2022',
    exp5_title: '<span>Oct 2017 - Jun 2020</span> Data Scientist',
    exp5_body:
      '<p><strong>ForceAI</strong> United States</p><p><strong>Key achievements:</strong></p><ul><li><strong>Trading strategy development:</strong> built 100+ algorithms and strategies for capital management combining technical and fundamental analysis.</li><li><strong>Higher forecasting accuracy:</strong> delivered ML-based stock forecasting systems with <strong>17% higher</strong> accuracy versus traditional approaches.</li><li><strong>Alternative data models:</strong> designed models using non-financial signals (news semantics, weather, astrology, and others) to expand alpha sources.</li><li><strong>Investment performance:</strong> achieved <strong>14% uplift</strong> in returns versus historical benchmarks.</li></ul>',
    exp5_meta:
      '<b>ForceAI</b><br>2 yrs 9 mos<br>United States<br><b>Role:</b> Data Scientist<br><b>Period:</b> Oct 2017 - Jun 2020',
    exp6_title: '<span>May 2016 - Oct 2017</span> Junior Data Scientist',
    exp6_body:
      '<p><strong>ARC Europe</strong></p><p><strong>Key achievements:</strong></p><ul><li><strong>Call-center optimization:</strong> built and implemented an operator planning model based on workload and schedules, reducing costs by <strong>8%</strong>.</li><li><strong>Operational analytics:</strong> applied statistical analysis and ML to optimize resource allocation and improve operational efficiency.</li></ul>',
    exp6_meta:
      '<b>ARC Europe</b><br>1 yr 6 mos<br><b>Role:</b> Junior Data Scientist<br><b>Period:</b> May 2016 - Oct 2017',
  },
  ru: {
    hero_role: 'ML/DL разработчик, специалист по Data Science',
    nav_home: 'ГЛАВНАЯ',
    nav_about: 'ОБО МНЕ',
    nav_resume: 'РЕЗЮМЕ',
    nav_publications: 'ПУБЛИКАЦИИ',
    nav_patents: 'ПАТЕНТЫ',
    nav_projects: 'ВИДЕО ПРОЕКТОВ',
    nav_contact: 'КОНТАКТЫ',
    about_title: 'КТО Я?',
    about_text:
      'Опытный руководитель в LLM/NLP с 10-летней экспертизой в Data Science. Сочетаю глубокое владение классическим ML, рекомендательными системами и современными GenAI/LLM технологиями. В карьере создавал как фундаментальные ML-решения, так и передовые GenAI-продукты, которые дают измеримый бизнес-эффект и персонализированный пользовательский опыт. Сильная сторона: развитие кросс-функциональных команд, запуск инноваций и внедрение передовых подходов в NLP и смежных направлениях.',
    about_focus_title: 'Ключевые Компетенции',
    about_focus_1: 'Стратегия LLM/NLP и управление командой',
    about_focus_2: 'Мультиагентные системы и оркестрация процессов',
    about_focus_3: 'Корпоративные RAG-решения, поиск и guardrails',
    about_focus_4: 'MLOps, CI/CD, Kubernetes и наблюдаемость',
    about_focus_5: 'Speech AI и автоматизация документов',
    about_focus_6: 'Рекомендательные системы и data-driven решения',
    resume_experience_title: 'Опыт Работы',
    skills_title: 'Ключевые Навыки',
    skill1_title: 'Лидерство и Delivery',
    skill1_body:
      '<ul><li>Управление командой, менторство, найм и развитие специалистов.</li><li>Формирование roadmap, синхронизация со стейкхолдерами, межфункциональная поставка.</li><li>Управление рисками, контроль сроков и коммуникация с руководством.</li></ul>',
    skill2_title: 'LLM/NLP и GenAI',
    skill2_body:
      '<ul><li>Проектирование и запуск production-решений на базе LLM/NLP для корпоративных процессов.</li><li>Prompt engineering, мультиагентные архитектуры, оценка качества и guardrails.</li><li>Speech AI конвейеры: транскрипция, суммаризация и извлечение действий.</li></ul>',
    skill3_title: 'RAG, Поиск и Рекомендации',
    skill3_body:
      '<ul><li>Корпоративные RAG-системы с настройкой retrieval и контролем качества.</li><li>Векторный поиск и нормализация номенклатуры на базе Milvus и эмбеддингов.</li><li>Рекомендательные системы для приоритизации отчётности и закупок.</li></ul>',
    skill4_title: 'MLOps и Платформенная Инженерия',
    skill4_body:
      '<ul><li>Микросервисная архитектура, CI/CD, Docker, Kubernetes, observability.</li><li>Версионирование моделей/данных, feature store, мониторинг и реакция на инциденты.</li><li>Надежная эксплуатация production-систем в рамках SLO/SLA.</li></ul>',
    skill5_title: 'Архитектура и Интеграции',
    skill5_body:
      '<ul><li>Оркестрация end-to-end процессов: от BPMN до исполнимых пайплайнов.</li><li>Событийная архитектура с аудируемостью и трассируемостью.</li><li>Интеграции уровня enterprise: ERP, ECM, HelpDesk, Jira/Service Desk, CRM.</li></ul>',
    skill6_title: 'Технологический Стек',
    skill6_body:
      '<ul><li>Python, SQL, FastAPI, LangGraph, PyTorch, TensorFlow.</li><li>PostgreSQL, Redis, Milvus, Airflow, Celery.</li><li>Prometheus/Grafana, GitLab CI/GitHub Actions, Linux, REST API.</li></ul>',
    education_title: 'Образование',
    edu1_title: '<span>1999 - 2004</span> Финансы и Кредит',
    edu1_body:
      '<p><strong>Новосибирский Государственный Университет Экономики и Управления</strong></p><p>Финансы и Кредит</p><p>Диплом с отличием</p>',
    edu2_title: '<span>2017</span> Специализация по Машинному Обучению',
    edu2_body:
      '<p><strong>Stanford University (Online)</strong></p><p>Прошел углубленный курс по машинному обучению: ключевые алгоритмы, оценка качества моделей и практическое применение.</p>',
    publications_title: 'Публикации',
    pub1_title:
      '<span>2025</span> Использование машинного обучения для поиска и разработки мультитаргетных функциональных продуктов на основе флавоноидов при MASLD',
    pub1_body:
      '<p><strong>Molecules</strong>, 2025, 30(21), 4159 · 22 окт. 2025 г.</p><p><a href="https://www.mdpi.com/1420-3049/30/21/4159" target="_blank" rel="noopener noreferrer">https://www.mdpi.com/1420-3049/30/21/4159</a></p>',
    pub2_title:
      '<span>2025</span> Разработка предиктивной модели биологической активности пищевых и микробных метаболитов в отношении рецептора эстрогена альфа (ERα) с использованием машинного обучения',
    pub2_body:
      '<p><strong>Big Data and Cognitive Computing</strong>, 2025, 9(4), 86 · 1 апр. 2025 г.</p><p><a href="https://www.mdpi.com/2504-2289/9/4/86" target="_blank" rel="noopener noreferrer">https://www.mdpi.com/2504-2289/9/4/86</a></p>',
    pub3_title:
      '<span>2025</span> ИСПОЛЬЗОВАНИЕ НЕЙРОННЫХ СЕТЕЙ ДЛЯ ПРОГНОЗИРОВАНИЯ МЕТАБОЛИЧЕСКОГО ПРОФИЛЯ ПИЩЕВЫХ ПРОДУКТОВ',
    pub3_body:
      '<p><strong>ТЕХНИКА И ТЕХНОЛОГИЯ ПИЩЕВЫХ ПРОИЗВОДСТВ</strong>, материалы ХVI Международной научно-технической конференции, Могилев, 2025</p><p>Издательство: Белорусский государственный университет пищевых и химических технологий, Могилев</p><p><a href="https://www.elibrary.ru/mvbmef" target="_blank" rel="noopener noreferrer">https://www.elibrary.ru/mvbmef</a></p>',
    pub4_title:
      '<span>2024</span> РАЗРАБОТКА МЕТОДИКИ ПРОЕКТИРОВАНИЯ ПЕРСОНАЛИЗИРОВАННЫХ РАЦИОНОВ ПИТАНИЯ НА ОСНОВЕ МЕТАГЕНОМНОГО АНАЛИЗА МИКРОБИОТЫ ЧЕЛОВЕКА',
    pub4_body:
      '<p><strong>ТРАЕКТОРИИ ТЕХНОЛОГИЧЕСКОГО РАЗВИТИЯ</strong>, ISSN: 2782-3555 · 1 окт. 2024 г.</p><p><a href="https://www.elibrary.ru/cmrrpp" target="_blank" rel="noopener noreferrer">https://www.elibrary.ru/cmrrpp</a></p>',
    pub5_title:
      '<span>2024</span> TRANSFORMING NUTRITION AND FOOD QUALITY THROUGH ARTIFICIAL INTELLIGENCE: CURRENT TRENDS AND FUTURE PERSPECTIVES',
    pub5_body:
      '<p><strong>ФГБОУ ВО «Российский экономический университет имени Г.В. Плеханова»</strong> · 19 мар. 2024 г.</p><p><a href="https://www.elibrary.ru/wvsmdm" target="_blank" rel="noopener noreferrer">https://www.elibrary.ru/wvsmdm</a></p>',
    patents_title: 'Патенты',
    patent1_title: '<span>2024</span> Свидетельство о государственной регистрации программы ЭВМ',
    patent1_body:
      '<p><strong>Государственная регистрация программы для ЭВМ:</strong> номер свидетельства 2024685159</p><p><strong>Название программы для ЭВМ:</strong> Цифровой подсказчик для производства карбамида в узле синтеза карбамида.</p>',
    exp1_title: '<span>Фев 2024 - Наст. время</span> LLM/NLP Team Lead',
    exp1_body:
      '<p>Веду направление LLM/NLP: полный цикл от идеи до продакшна.</p><ul><li><strong>Мультиагентные платформы:</strong> проектирование и запуск систем на базе LangGraph/A2A Bridge; state-machine, роли агентов, политика эскалаций, наблюдаемость.</li><li><strong>RAG-решения уровня предприятия:</strong> чат-боты с доступом к ERP/ECM/HelpDesk; guardrails, оценка качества (RAG-ASQA/векторные метрики), прод-мониторинг.</li><li><strong>Интеллектуальный поиск и нормализация номенклатуры:</strong> Milvus/векторные индексы; точный поиск и сопоставление наименований КСР/ОЗМ для закупок и складов.</li><li><strong>Автоматизация документов:</strong> извлечение структурированных данных из PDF/Word и генерация управленческих Excel-таблиц с трассируемостью и валидацией.</li><li><strong>Speech AI:</strong> транскрипция Zoom-созвонов и авто-резюмирование (решения/экшены); интеграция с Jira/CRM для автогенерации задач.</li><li><strong>Поддержка/HelpDesk:</strong> классификация обращений, интеллектуальная маршрутизация и автосоздание тикетов (Jira/Service Desk) с соблюдением SLO/SLA.</li><li><strong>Рекомендательные системы:</strong> умные рекомендации по отчётности и закупкам; приоритизация и принятие решений на основе данных.</li><li><strong>Оркестрация workflow:</strong> трансформация бизнес-процессов end-to-end (BPMN → исполнимые пайплайны), событийная шина, аудируемость, observability.</li><li><strong>Инфраструктура:</strong> микросервисы, CI/CD, контейнеризация, Kubernetes, MLOps (версионирование данных/моделей, фиче-стор, мониторинг).</li></ul>',
    exp1_meta:
      '<b>EuroChem</b><br>Полная занятость · 2 г 11 мес<br>Удаленно<br><b>Должность:</b> LLM/NLP Team Lead<br><b>Период:</b> Фев 2024 - Наст. время · 2 г 1 мес',
    exp2_title: '<span>Апр 2023 - Фев 2024</span> Senior Data Scientist',
    exp2_body:
      '<p>Разработал программу "Цифровой подсказчик для производства карбамида" (гос. регистрация № 2024685159), предназначенную для использования в качестве цифрового советчика на базе машинного обучения (ML) для стабилизации и оптимизации работы цехов по производству карбамида.</p><p>Программа применяется на производственных линиях, обладающих достаточной автоматизацией и цифровизацией, с доступом к базе данных производственных параметров за период более года и дискретностью данных в 1 минуту.</p><p><strong>Программа обеспечивает:</strong></p><ul><li>стабилизацию и оптимизацию режима синтеза карбамида, что позволило компании увеличить удельный выход на <strong>1.5%</strong>;</li><li>прогнозирование и оптимизацию ключевых параметров процесса в реальном времени для повышения выработки и снижения расхода аммиака;</li><li>оценку и корректировку технологических параметров при приближении к границам норм технологического режима (НТР), предотвращая их превышение.</li></ul><p>Представил результаты внедрения на II Федеральном форуме «Цифровая Химия», где рассказал о достигнутых результатах и значении программы для отрасли.</p>',
    exp2_meta:
      '<b>EuroChem</b><br>Полная занятость · 11 мес<br>Москва, Россия<br><b>Должность:</b> Senior Data Scientist<br><b>Период:</b> Апр 2023 - Фев 2024',
    exp3_title: '<span>Июл 2021 - Апр 2023</span> Senior Data Scientist',
    exp3_body:
      '<p><strong>NutriTech (nGENE.io)</strong> · Контракт</p><p><strong>Израиль · Гибридный формат</strong></p><p><strong>Ключевые достижения и технологии:</strong></p><ul><li><strong>Создание интеллектуальной платформы:</strong> разработал платформу nGENE, использующую методы ML для проектирования персонализированных рационов на основе анализа геномных данных и экспрессии генов по уникальной авторской методике.</li><li><strong>Технический стек и инфраструктура:</strong> Django, Docker, PostgreSQL, Redis, Traefik, Celery, Flower, PyTorch, TensorFlow, Keras.</li><li><strong>Алгоритмы и методы:</strong> NLP (WordCloud, NLTK), KMeans, PCA, графовые нейронные сети (GNN), трансформеры (T5, Transformers), RandomForestClassifier, XGBClassifier.</li></ul>',
    exp3_meta:
      '<b>NutriTech (nGENE.io)</b><br>Контракт · 1 г 10 мес<br>Израиль · Гибридный формат<br><b>Должность:</b> Senior Data Scientist<br><b>Период:</b> Июл 2021 - Апр 2023',
    exp4_title: '<span>Июн 2020 - Дек 2022</span> Senior Data Scientist',
    exp4_body:
      '<p><strong>Manitorium</strong> · Полная занятость</p><p><strong>Израиль · Remote</strong></p><p><strong>Ключевые достижения:</strong></p><ul><li><strong>Беспрерывность аналитических процессов:</strong> организовал и успешно реализовал комплексную миграцию данных, что обеспечило бесперебойную работу аналитических систем в условиях удалённого формата.</li><li><strong>Глубокий анализ рыночных тенденций:</strong> выявил скрытые закономерности в данных, что позволило глубже понять динамику рыночных факторов и оптимизировать стратегию принятия инвестиционных решений.</li><li><strong>Инновационное прогнозирование цен:</strong> разработал классификационную модель для прогнозирования ценовых трендов, объединяющую технический, фундаментальный и семантический анализ.</li></ul>',
    exp4_meta:
      '<b>Manitorium</b><br>Полная занятость · 2 г 7 мес<br>Израиль · Удаленно<br><b>Должность:</b> Senior Data Scientist<br><b>Период:</b> Июн 2020 - Дек 2022',
    exp5_title: '<span>Окт 2017 - Июн 2020</span> Data Scientist (Дата-сайентист)',
    exp5_body:
      '<p><strong>ForceAI</strong></p><p><strong>Соединенные Штаты Америки</strong></p><p><strong>Ключевые достижения:</strong></p><ul><li><strong>Разработка торговых стратегий:</strong> создал свыше 100 алгоритмов и стратегий для управления капиталом, комбинирующих технический и фундаментальный анализ.</li><li><strong>Прогнозирование цен с повышенной точностью:</strong> разработал прогнозные системы на основе ML, обеспечившие прогнозирование цен акций на <strong>17%</strong> точнее по сравнению с традиционными методами.</li><li><strong>Модели на альтернативных данных:</strong> построил модели, учитывающие нефинансовые сигналы (семантика новостей, погодные условия, астрология и пр.).</li><li><strong>Улучшение инвестиционных показателей:</strong> добился роста доходности на <strong>14%</strong> по сравнению с историческими результатами.</li></ul>',
    exp5_meta:
      '<b>ForceAI</b><br>2 г 9 мес<br>Соединенные Штаты Америки<br><b>Должность:</b> Data Scientist (Дата-сайентист)<br><b>Период:</b> Окт 2017 - Июн 2020',
    exp6_title: '<span>Май 2016 - Окт 2017</span> Junior Data Scientist',
    exp6_body:
      '<p><strong>ARC Europe</strong></p><p><strong>Ключевые достижения:</strong></p><ul><li><strong>Оптимизация работы call-центра:</strong> разработал и внедрил модель оптимизации планирования операторов на основе анализа их загрузки и графиков работы, что позволило снизить затраты call-центра на <strong>8%</strong>.</li><li><strong>Аналитика данных для повышения эффективности:</strong> использовал методы статистического анализа и ML для определения оптимальных ресурсов, способствующих улучшению операционной эффективности.</li></ul>',
    exp6_meta:
      '<b>ARC Europe</b><br>1 г 6 мес<br><b>Должность:</b> Junior Data Scientist<br><b>Период:</b> Май 2016 - Окт 2017',
  },
};

function applyLanguage(lang: Lang): void {
  const dict = translations[lang];

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (key && dict[key]) {
      node.textContent = dict[key];
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((node) => {
    const key = node.dataset.i18nHtml;
    if (key && dict[key]) {
      node.innerHTML = dict[key];
    }
  });

  document.documentElement.lang = lang === 'ru' ? 'ru' : 'en';
  localStorage.setItem(STORAGE_KEY, lang);

  document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function initLanguageSwitcher(): void {
  const saved = localStorage.getItem(STORAGE_KEY);
  const preferred: Lang = saved === 'ru' ? 'ru' : 'en';
  applyLanguage(preferred);

  document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang === 'ru' ? 'ru' : 'en';
      applyLanguage(lang);
    });
  });
}

function autoScrollToAbout(): void {
  if (window.location.hash) {
    return;
  }

  const aboutSection = document.getElementById('about');
  if (!aboutSection) {
    return;
  }

  window.setTimeout(() => {
    window.scrollTo({
      top: aboutSection.offsetTop,
      behavior: 'smooth',
    });
  }, 250);
}

initSmoothScroll();
initLanguageSwitcher();
autoScrollToAbout();
