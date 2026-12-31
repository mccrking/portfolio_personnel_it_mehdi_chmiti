import type { Localized } from "./profile";
export type Category =
  | "genai"
  | "ml"
  | "data"
  | "mining"
  | "deep"
  | "vision"
  | "software";
export type Project = {
  slug: string;
  name: string;
  category: Category;
  featured: boolean;
  type: "private" | "public" | "academic";
  stack: string[];
  github?: string;
  description: Localized;
  context: Localized;
  approach: Localized;
  evaluation: Localized;
  flow: string[];
  visual:
    | "network"
    | "pipeline"
    | "flight"
    | "signal"
    | "voice"
    | "image"
    | "orbits"
    | "weather"
    | "sentiment"
    | "grid";
  // Only use approved public images. Undefined preserves the conceptual visual.
  screenshot?: string;
};
export const categoryNames: Record<Category, Localized> = {
  genai: { fr: "IA générative", en: "Generative AI" },
  ml: { fr: "Machine Learning", en: "Machine Learning" },
  data: { fr: "Data Engineering", en: "Data Engineering" },
  mining: { fr: "Data Mining", en: "Data Mining" },
  deep: { fr: "Deep Learning", en: "Deep Learning" },
  vision: { fr: "Vision artificielle", en: "Computer Vision" },
  software: { fr: "Développement", en: "Software Development" },
};
const repo = (name: string) => `https://github.com/mccrking/${name}`;
export const projects: Project[] = [
  {
    slug: "mifa-ai",
    name: "MIFA AI",
    category: "genai",
    featured: true,
    type: "private",
    visual: "network",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Prisma",
      "SQLite",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Docker",
      "RAG",
    ],
    description: {
      fr: "Un agent commercial conversationnel qui relie produits, connaissances métier et recommandations.",
      en: "A conversational sales agent connecting products, business knowledge, and recommendations.",
    },
    context: {
      fr: "Conçu pour MIFA MOTORS — Yamaha Maroc, MIFA AI accompagne la découverte produit et les interactions commerciales. Le projet associe un assistant multilingue et une plateforme administrative.",
      en: "Designed for MIFA MOTORS — Yamaha Morocco, MIFA AI supports product discovery and commercial conversations through a multilingual assistant and an administrative platform.",
    },
    approach: {
      fr: "L’approche combine recherche hybride RAG, embeddings multilingues et données produits structurées. L’assistant prend en charge le français, l’anglais et l’arabe, la compréhension multi-intention, la mémoire conversationnelle, la comparaison de produits et les recommandations. Le périmètre comprend aussi les points de vente, les prospects, la gestion documentaire, les rôles d’accès, les statistiques d’utilisation LLM et les journaux d’audit. La conception distingue les bases métier et conversationnelles et prévoit plusieurs fournisseurs de modèles.",
      en: "The approach combines hybrid RAG, multilingual embeddings, and structured product data. The assistant supports French, English, and Arabic, multi-intent understanding, conversational memory, product comparison, and recommendations. The scope also includes commercial locations, leads, document management, access roles, LLM usage statistics, and audit logs. The design separates business and conversation databases and accommodates multiple model providers.",
    },
    evaluation: {
      fr: "La documentation décrit 48 produits initiaux, 50 documents de connaissances, 26 points commerciaux, 22 intentions et 8 états émotionnels. Les totaux de tests les plus récents ne sont pas vérifiés et ne sont donc pas publiés ici. L’implémentation locale repose sur Next.js, TypeScript, Prisma et SQLite. L’architecture cible prévoit Docker, PostgreSQL, pgvector et Redis. L’implémentation locale et la préparation au déploiement ne constituent pas une mise en production : celle-ci dépend de l’infrastructure et de l’approbation de l’entreprise. Redis, Docker et la séparation des services font partie de l’architecture cible. Aucun impact commercial ni performance de production n’est revendiqué. Les visuels sont des concepts neutres, sans données ni captures internes.",
      en: "Documentation describes 48 initial products, 50 knowledge documents, 26 commercial locations, 22 intentions, and 8 emotional states. The latest test totals have not been verified and are not published here. The local implementation uses Next.js, TypeScript, Prisma, and SQLite. The target architecture includes Docker, PostgreSQL, pgvector, and Redis. Local implementation and deployment preparation do not constitute a production release: final deployment depends on company infrastructure and approval. Redis, Docker, and service separation are part of the target architecture. No commercial impact or production performance is claimed. Visuals are neutral concepts without internal data or screenshots.",
    },
    flow: [
      "Conversation",
      "Intent + memory",
      "Hybrid retrieval",
      "LLM + business data",
      "Response",
    ],
  },
  {
    slug: "flight-delay-analytics",
    name: "Flight Delay Analytics",
    category: "data",
    featured: true,
    type: "academic",
    github: repo("flight-delay-analytics"),
    visual: "flight",
    stack: [
      "Python",
      "Apache Spark",
      "Kafka",
      "Delta Lake",
      "Airflow",
      "Great Expectations",
      "MLflow",
      "Superset",
      "Docker",
    ],
    description: {
      fr: "Analyser la ponctualité des vols new-yorkais avec un pipeline Big Data, des contrôles qualité et un tableau de bord interactif.",
      en: "Analyze New York flight punctuality with a Big Data pipeline, data quality checks, and an interactive dashboard.",
    },
    context: {
      fr: "Projet Big Data consacré aux retards à l’arrivée des vols au départ de JFK, Newark et LaGuardia. Les analyses historiques de nycflights13 sont complétées par des observations météo et de trafic aérien.",
      en: "A Big Data project exploring arrival delays for flights departing from JFK, Newark, and LaGuardia. Historical nycflights13 analysis is complemented by weather and air traffic observations.",
    },
    approach: {
      fr: "Spark traite les données dans les couches Bronze, Silver et Gold de Delta Lake, avec validation Great Expectations. Kafka achemine les observations OpenSky et Aviation Weather. Airflow orchestre les traitements, MLflow suit les modèles de forêt aléatoire et Superset expose les analyses. Prometheus et Grafana suivent la disponibilité et la fraîcheur des flux.",
      en: "Spark processes data through Bronze, Silver, and Gold Delta Lake layers, with Great Expectations validation. Kafka carries OpenSky and Aviation Weather observations. Airflow orchestrates processing, MLflow tracks random forest models, and Superset presents analytics. Prometheus and Grafana monitor availability and feed freshness.",
    },
    evaluation: {
      fr: "Le dépôt fournit un tableau de bord HTML consultable hors ligne, des métriques et des scripts de validation. Les modèles utilisent une séparation chronologique sur les vols de 2013 ; les observations récentes ne servent pas à leur entraînement. Le fonctionnement des flux dépend des API externes et des services locaux. Les résultats documentés ne sont pas une garantie de prédiction opérationnelle.",
      en: "The repository includes an offline HTML dashboard, metrics, and validation scripts. Models use a chronological split of 2013 flights; recent observations are not training data. Live feeds depend on external APIs and local services. Documented results do not guarantee operational prediction performance.",
    },
    flow: [
      "Flights + weather",
      "Spark / Kafka",
      "Delta Lake",
      "Quality + models",
      "Dashboards",
    ],
  },
  {
    slug: "accessivoice",
    name: "AccessiVoice",
    category: "software",
    featured: true,
    type: "academic",
    github: repo("AccessiVoice"),
    visual: "voice",
    stack: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLite",
      "Scikit-learn",
      "TF-IDF",
      "Playwright",
    ],
    description: {
      fr: "Un portail universitaire de démonstration accessible à la voix, au texte et au clavier, avec assistant de démarches guidées.",
      en: "A demo university portal accessible through voice, text, and keyboard, with a guided administrative assistant.",
    },
    context: {
      fr: "Projet de développement d’application intelligente destiné à explorer l’accessibilité des démarches universitaires : consultation des notes, préparation de formulaires et suivi des demandes.",
      en: "An intelligent application project exploring accessible university procedures: viewing grades, preparing forms, and tracking requests.",
    },
    approach: {
      fr: "L’interface React/TypeScript communique avec une API FastAPI et un stockage SQLite. La reconnaissance d’intentions combine TF-IDF et régression logistique, avec des règles de dialogue pour les démarches guidées. Les actions demandent confirmation ; les préférences d’affichage et les expressions personnelles permettent d’adapter l’expérience avec le consentement de l’utilisateur.",
      en: "A React/TypeScript interface connects to a FastAPI backend and SQLite storage. Intent recognition combines TF-IDF and logistic regression with dialogue rules for guided procedures. Actions require confirmation; display preferences and personal expressions adapt the experience with user consent.",
    },
    evaluation: {
      fr: "Les données et démarches sont fictives : aucun service universitaire externe n’est connecté. Les tests navigateur simulent les événements vocaux ; le microphone et le son doivent aussi être vérifiés manuellement. La disponibilité de la voix dépend du navigateur et des services associés. Le texte et le clavier restent utilisables.",
      en: "Data and procedures are fictional; no external university service is connected. Browser tests simulate speech events, while microphone and audio behavior also require manual checks. Voice availability depends on the browser and associated services. Text and keyboard input remain available.",
    },
    flow: [
      "Voice / text / keyboard",
      "Intent + dialogue",
      "Confirmation",
      "FastAPI / SQLite",
      "Request tracking",
    ],
  },
  {
    slug: "ressenti",
    name: "Ressenti — PFA",
    category: "ml",
    featured: true,
    type: "academic",
    github: repo("projetpfa_5AIDO"),
    visual: "sentiment",
    stack: [
      "Python",
      "Scikit-learn",
      "Transformers",
      "spaCy",
      "FastAPI",
      "Flutter",
      "SQLite",
      "PostgreSQL",
    ],
    description: {
      fr: "Un journal personnel multilingue associant saisie hors connexion, analyse descriptive des émotions et bilans extractifs.",
      en: "A multilingual personal journal combining offline entries, descriptive emotion analysis, and extractive summaries.",
    },
    context: {
      fr: "Projet de fin d’année réalisé en équipe, en français, anglais et arabe. Ma contribution porte sur le volet IA : préparation et évaluation des modèles, analyse des émotions et outils de consultation du journal. Le mobile et le backend ont été développés par les autres membres de l’équipe.",
      en: "A team end-of-year project supporting French, English, and Arabic. My contribution focuses on AI: model preparation and evaluation, emotion analysis, and journal consultation tools. Other team members developed the mobile client and backend.",
    },
    approach: {
      fr: "Le volet IA compare des baselines scikit-learn et des modèles transformers, avec seuils et choix par langue. Les thèmes et bilans s’appuient sur les textes du journal. L’application commune associe un client Flutter hors connexion, une API FastAPI, des consentements distincts et une synchronisation avec PostgreSQL. La version de soutenance documentée utilise un modèle TF-IDF V2 et un assistant à routage par règles.",
      en: "The AI component compares scikit-learn baselines and transformer models with language-specific thresholds and selection. Themes and summaries draw on journal entries. The shared application combines an offline Flutter client, a FastAPI API, separate consent settings, and PostgreSQL synchronization. The documented presentation version uses a TF-IDF V2 model and a rule-routed assistant.",
    },
    evaluation: {
      fr: "Les émotions déclarées restent distinctes des estimations du modèle. L’outil ne fournit pas de diagnostic médical ; la darija reste expérimentale et certaines classes sont masquées lorsque leur validation linguistique est insuffisante. Les corpus et poids ne sont pas inclus dans le clonage. Les fonctionnalités IA disponibles dépendent des modèles installés et de la version exécutée.",
      en: "Self-reported emotions remain separate from model estimates. The tool does not provide a medical diagnosis; Darija remains experimental, and some classes are withheld when language validation is insufficient. Datasets and model weights are not included in a clone. Available AI features depend on installed models and the running version.",
    },
    flow: [
      "Journal entry",
      "Consent",
      "Language + emotion models",
      "Themes + summaries",
      "Personal trends",
    ],
  },
  {
    slug: "image-denoising",
    name: "Image Denoising",
    category: "vision",
    featured: true,
    type: "academic",
    github: repo("image-denoising-streamlit"),
    visual: "image",
    stack: ["Python", "Streamlit", "NumPy", "OpenCV", "Scikit-image"],
    description: {
      fr: "Comparer les filtres moyenneur, médian et gaussien sur des images bruitées, avec paramètres et mesures exportables.",
      en: "Compare mean, median, and Gaussian filters on noisy images, with adjustable parameters and exportable measurements.",
    },
    context: {
      fr: "Projet de vision artificielle consacré au débruitage classique d’images. Une interface Streamlit permet de simuler un bruit ou d’importer une image déjà bruitée pour observer les effets du filtrage.",
      en: "A computer vision project exploring classical image denoising. A Streamlit interface lets users simulate noise or upload an already noisy image to inspect filtering effects.",
    },
    approach: {
      fr: "Les trois filtres partagent la même entrée et des conditions de bord identiques. Le noyau, le sigma et la graine sont réglables. En mode simulation, MSE, PSNR et SSIM comparent les sorties à une référence propre. Un export ZIP rassemble images, mesures CSV et paramètres JSON.",
      en: "All three filters share the same input and border conditions. Kernel size, sigma, and seed are adjustable. In simulation mode, MSE, PSNR, and SSIM compare outputs with a clean reference. A ZIP export includes images, CSV measurements, and JSON parameters.",
    },
    evaluation: {
      fr: "Sans référence propre, les métriques de fidélité ne sont pas calculées. Le classement des filtres dépend du bruit, des paramètres et de la métrique ; le lissage peut aussi dégrader les détails. Les calculs sont locaux et les images importées sont limitées à 1 200 pixels de côté pour la démonstration.",
      en: "Fidelity metrics are not calculated without a clean reference. Filter rankings depend on noise, parameters, and the metric; smoothing can also degrade detail. Processing is local, and uploaded images are resized to fit within 1,200 pixels per side for the demo.",
    },
    flow: [
      "Image",
      "Noise / upload",
      "Three filters",
      "MSE / PSNR / SSIM",
      "ZIP export",
    ],
  },
  {
    slug: "agentic-ai-mcp",
    name: "Agentic AI & MCP",
    category: "genai",
    featured: true,
    type: "academic",
    github: repo("AgenticAI-MCPproject"),
    visual: "network",
    stack: [
      "Python",
      "LangChain",
      "LangGraph",
      "MCP",
      "Streamlit",
      "n8n",
      "RAG",
    ],
    description: {
      fr: "Un démonstrateur SAV associant orchestration d’agents, recherche documentaire texte-image et outils exposés via MCP.",
      en: "An after-sales support demo combining agent orchestration, text-image document retrieval, and MCP tools.",
    },
    context: {
      fr: "Projet d’IA générative multimodale autour de deux parcours : consulter des documents techniques et vérifier une garantie. Les appareils, illustrations et fiches de garantie du scénario sont fictifs.",
      en: "A multimodal generative AI project built around two paths: technical document consultation and warranty lookup. Scenario devices, illustrations, and warranty records are fictional.",
    },
    approach: {
      fr: "LangGraph route les demandes vers un agent documentaire ou un agent de garantie. Le serveur MCP expose la recherche multimodale par Streamable HTTP. Le RAG cite les passages et les pages, et rapproche des pictogrammes des figures du corpus. Des exemples LangChain explorent mémoire, outils et validation humaine ; un workflow n8n illustre l’intégration du serveur.",
      en: "LangGraph routes requests to a document agent or a warranty agent. An MCP server exposes multimodal retrieval over Streamable HTTP. RAG cites passages and pages and matches pictograms against corpus figures. LangChain examples explore memory, tools, and human approval; an n8n workflow illustrates server integration.",
    },
    evaluation: {
      fr: "Le routage SAV repose sur des règles et la recherche visuelle est adaptée aux pictogrammes de démonstration, sans prétention de vision générale. Les parcours SAV, le RAG LangGraph et Streamlit peuvent fonctionner sans clé d’API. Les agents LangChain avec LLM exigent une clé. L’exécution n8n avec identifiant OpenAI et la vérification graphique Studio restent à effectuer selon le dépôt.",
      en: "Support routing is rule-based, and visual matching is tailored to demo pictograms rather than general-purpose vision. The support paths, LangGraph RAG, and Streamlit can run without an API key. LLM-backed LangChain agents require a key. The repository lists the n8n run with OpenAI credentials and graphical Studio verification as pending.",
    },
    flow: [
      "Question + image",
      "LangGraph router",
      "Document / warranty agent",
      "MCP tools",
      "Sourced response",
    ],
  },
  {
    slug: "mediapulse-360",
    name: "MediaPulse 360",
    category: "data",
    featured: true,
    type: "public",
    github: repo("media360_project"),
    visual: "pipeline",
    stack: [
      "Python",
      "Apache Airflow",
      "PostgreSQL",
      "MinIO",
      "Docker",
      "Streamlit",
    ],
    description: {
      fr: "De l’actualité brute à l’information exploitable. Un pipeline orchestré, une architecture Medallion.",
      en: "From raw news to usable intelligence. An orchestrated pipeline with a Medallion architecture.",
    },
    context: {
      fr: "Centraliser des flux d’actualité RSS et les transformer en données exploitables pour l’analyse, au sein d’une plateforme automatisée.",
      en: "Centralize RSS news feeds and transform them into usable analytical data within an automated platform.",
    },
    approach: {
      fr: "L’ingestion RSS alimente un stockage data lake MinIO. L’architecture Medallion structure les couches de données, Airflow orchestre les traitements et les tableaux de bord Streamlit présentent les données analytiques. PostgreSQL et Docker complètent le système.",
      en: "RSS ingestion feeds a MinIO data lake. A Medallion architecture structures data layers, Airflow orchestrates processing, and Streamlit dashboards present analytical data. PostgreSQL and Docker complete the system.",
    },
    evaluation: {
      fr: "Le dépôt public permet d’examiner les traitements et la configuration. Les garanties d’idempotence, la fraîcheur des flux, les volumes traités et la couverture des tests doivent être évalués à partir du code et d’une exécution reproductible. Aucun débit ni niveau de service n’est annoncé.",
      en: "The public repository allows inspection of processing and configuration. Idempotency guarantees, feed freshness, processing volumes, and test coverage should be assessed through the code and a reproducible run. No throughput or service level is claimed.",
    },
    flow: ["RSS", "Airflow", "Bronze / MinIO", "Silver", "Gold / dashboards"],
  },
  {
    slug: "fraudguard",
    name: "FraudGuard",
    category: "ml",
    featured: true,
    type: "public",
    github: repo("FraudGuard"),
    visual: "signal",
    stack: ["Python", "Scikit-learn", "Pandas", "SMOTE"],
    description: {
      fr: "Explorer la détection de fraude et le défi des classes déséquilibrées.",
      en: "Exploring fraud detection and the challenge of imbalanced classes.",
    },
    context: {
      fr: "Étudier un pipeline de classification pour la détection de fraude, en comparant des algorithmes et des approches du déséquilibre de classes.",
      en: "Study a classification pipeline for fraud detection by comparing algorithms and approaches to class imbalance.",
    },
    approach: {
      fr: "Le projet compare la régression logistique et Random Forest, avec préparation des données, rééquilibrage avec SMOTE et évaluation précision-rappel. Des artefacts de prédiction réutilisables rendent le travail exploitable au-delà de l’entraînement.",
      en: "The project compares logistic regression and Random Forest, with data preparation, SMOTE rebalancing, and precision-recall evaluation. Reusable prediction artifacts extend the work beyond training.",
    },
    evaluation: {
      fr: "Les données de démonstration peuvent être synthétiques : les résultats ne constituent pas une validation sur des transactions bancaires réelles. Toute comparaison doit tenir compte des classes déséquilibrées, de la séparation entraînement/test et des risques de fuite de données. Aucun score non vérifié n’est publié.",
      en: "Demonstration data may be synthetic: results do not establish validation on real bank transactions. Comparisons must account for class imbalance, train/test separation, and data leakage risks. No unverified scores are published.",
    },
    flow: [
      "Data",
      "Preprocessing",
      "SMOTE / training",
      "Validation",
      "Prediction",
    ],
  },
  {
    slug: "recomate",
    name: "RecoMate",
    category: "ml",
    featured: true,
    type: "public",
    github: repo("RecoMate"),
    visual: "orbits",
    stack: ["Python", "Scikit-learn", "FastAPI", "Streamlit", "SQLite"],
    description: {
      fr: "Des recommandations hybrides, à la croisée du contenu, des utilisateurs et de la popularité.",
      en: "Hybrid recommendations connecting content, users, and popularity signals.",
    },
    context: {
      fr: "Explorer plusieurs sources de pertinence pour proposer des recommandations, plutôt que de dépendre d’un seul signal.",
      en: "Explore multiple sources of relevance for recommendations instead of relying on a single signal.",
    },
    approach: {
      fr: "Combinaison du filtrage par contenu (TF-IDF), du filtrage collaboratif et des signaux de popularité, pour des films et des produits. FastAPI, Streamlit et SQLite soutiennent l’exposition et l’exploration du système.",
      en: "Combines content-based filtering (TF-IDF), collaborative filtering, and popularity signals for films and products. FastAPI, Streamlit, and SQLite support exposing and exploring the system.",
    },
    evaluation: {
      fr: "Les performances de recommandation et le comportement pour les nouveaux utilisateurs nécessitent une évaluation reproductible. Aucune amélioration chiffrée de pertinence ou d’engagement n’est revendiquée.",
      en: "Recommendation performance and behavior for new users require reproducible evaluation. No quantitative relevance or engagement improvement is claimed.",
    },
    flow: [
      "Content",
      "User signals",
      "Hybrid ranking",
      "FastAPI",
      "Recommendations",
    ],
  },
  {
    slug: "meteoflow",
    name: "MétéoFlow ETL",
    category: "data",
    featured: true,
    type: "public",
    github: repo("meteoflow-etl"),
    visual: "weather",
    stack: ["Python", "Pandas", "PostgreSQL", "Docker", "Cron"],
    description: {
      fr: "Extraire, valider et structurer les données météo pour l’analyse.",
      en: "Extracting, validating, and structuring weather data for analysis.",
    },
    context: {
      fr: "Automatiser la collecte de données météorologiques historiques et leur préparation pour des usages analytiques.",
      en: "Automate historical weather data collection and preparation for analytical use.",
    },
    approach: {
      fr: "Un pipeline ETL Python extrait les données, valide les observations et charge les enregistrements dans PostgreSQL. Pandas soutient les transformations ; Cron et Docker permettent l’exécution planifiée et l’environnement du pipeline.",
      en: "A Python ETL pipeline extracts data, validates observations, and loads records into PostgreSQL. Pandas supports transformations; Cron and Docker provide scheduled execution and the pipeline environment.",
    },
    evaluation: {
      fr: "La provenance exacte des observations, les règles de validation et les conditions de relance sont à consulter dans le dépôt. Les données manquantes et la couverture temporelle doivent être vérifiées avant toute analyse. Aucun volume ni taux de disponibilité n’est annoncé.",
      en: "Consult the repository for exact observation provenance, validation rules, and rerun behavior. Missing data and temporal coverage should be checked before analysis. No volume or availability rate is claimed.",
    },
    flow: [
      "Weather source",
      "Extract",
      "Validate / transform",
      "PostgreSQL",
      "Analytics",
    ],
  },
  {
    slug: "sentimentscope",
    name: "SentimentScope",
    category: "ml",
    featured: true,
    type: "public",
    github: repo("SentimentScope"),
    visual: "sentiment",
    stack: ["Python", "Transformers", "DistilBERT", "NLTK", "Streamlit"],
    description: {
      fr: "Comprendre les nuances du texte grâce à l’analyse de sentiment multilingue.",
      en: "Exploring the nuances of text through multilingual sentiment analysis.",
    },
    context: {
      fr: "Permettre l’exploration de sentiments dans des textes multilingues et des fichiers CSV via une application interactive.",
      en: "Enable sentiment exploration in multilingual texts and CSV files through an interactive application.",
    },
    approach: {
      fr: "L’application associe des modèles Transformers et des approches lexicales pour la classification. DistilBERT et NLTK font partie de la boîte à outils ; Streamlit permet le traitement CSV et l’analyse interactive.",
      en: "The application supports Transformer models and lexicon-based classification. DistilBERT and NLTK are part of the toolkit; Streamlit enables CSV processing and interactive analysis.",
    },
    evaluation: {
      fr: "L’ironie, les variations de langue et les textes hors domaine peuvent limiter la classification. Les résultats doivent être interprétés dans leur contexte et ne constituent pas une mesure certaine des émotions d’une personne. Aucun score de précision non vérifié n’est publié.",
      en: "Irony, language variation, and out-of-domain text can limit classification. Results require contextual interpretation and are not a definitive measure of a person’s emotions. No unverified accuracy score is published.",
    },
    flow: [
      "Text / CSV",
      "Preprocessing",
      "Transformer / lexicon",
      "Classification",
      "Exploration",
    ],
  },
  {
    slug: "hotel-booking",
    name: "Hotel Booking Prediction",
    category: "mining",
    featured: false,
    type: "academic",
    visual: "grid",
    stack: ["Data Mining", "EDA", "Feature engineering", "Classification"],
    description: {
      fr: "Explorer les facteurs d’annulation des réservations hôtelières.",
      en: "Exploring factors behind hotel booking cancellations.",
    },
    context: {
      fr: "Projet Data Mining sur Hotel Booking Demand : 119 390 lignes et 32 colonnes originales, avec is_canceled comme cible. Le contexte est celui de l’hôtellerie et de la gestion des revenus.",
      en: "A Data Mining project on Hotel Booking Demand: 119,390 records and 32 original columns, targeting is_canceled in hospitality and revenue management.",
    },
    approach: {
      fr: "Analyse exploratoire, prétraitement, ingénierie des variables, classification et interprétation métier. Source du jeu de données : Kaggle, Hotel Booking Demand, publié par jessemostipak.",
      en: "Exploratory analysis, preprocessing, feature engineering, classification, and business interpretation. Dataset source: Kaggle, Hotel Booking Demand, published by jessemostipak.",
    },
    evaluation: {
      fr: "Les algorithmes et résultats précis ne sont pas confirmés. Aucun score ni lien vers un dépôt n’est ajouté. La provenance et les conditions d’utilisation du jeu de données doivent être consultées avant réutilisation.",
      en: "Specific algorithms and results are not confirmed. No score or repository link is added. Review dataset provenance and usage conditions before reuse.",
    },
    flow: [
      "Hotel Booking Demand",
      "EDA",
      "Preprocessing",
      "Classification",
      "Interpretation",
    ],
  },
  {
    slug: "deep-learning",
    name: "Deep Learning Lab",
    category: "deep",
    featured: false,
    type: "public",
    github: repo("deeplearning"),
    visual: "network",
    stack: ["Python", "PyTorch", "Scikit-learn", "CIFAR-10"],
    description: {
      fr: "Comparer MLP, CNN, RNN, LSTM, GRU et CNN-LSTM sur CIFAR-10.",
      en: "Comparing MLP, CNN, RNN, LSTM, GRU, and CNN-LSTM on CIFAR-10.",
    },
    context: {
      fr: "Une exploration comparative de plusieurs architectures de réseaux de neurones à partir du jeu de données CIFAR-10.",
      en: "A comparative exploration of neural network architectures using the CIFAR-10 dataset.",
    },
    approach: {
      fr: "Implémentation et évaluation des architectures MLP, CNN, RNN, LSTM, GRU et hybride CNN-LSTM avec PyTorch. Le projet permet d’examiner différentes formulations d’un même problème de classification.",
      en: "Implementation and evaluation of MLP, CNN, RNN, LSTM, GRU, and hybrid CNN-LSTM architectures with PyTorch, exploring different formulations of a classification problem.",
    },
    evaluation: {
      fr: "Les configurations, protocoles d’entraînement et résultats sont à examiner dans le dépôt. Aucune architecture n’est présentée comme gagnante sans vérification des conditions de comparaison.",
      en: "Review configurations, training protocols, and results in the repository. No architecture is presented as the winner without verifying comparison conditions.",
    },
    flow: [
      "CIFAR-10",
      "Preparation",
      "Neural architectures",
      "Training",
      "Evaluation",
    ],
  },
  {
    slug: "calorie-ai",
    name: "CalorieAI",
    category: "software",
    featured: false,
    type: "public",
    github: repo("calorieAI"),
    visual: "orbits",
    stack: ["TypeScript", "Next.js", "React", "Prisma"],
    description: {
      fr: "Une application de suivi alimentaire et de gestion des calories.",
      en: "A food tracking and calorie management application.",
    },
    context: {
      fr: "Un projet applicatif consacré au suivi de l’alimentation.",
      en: "An application project focused on food tracking.",
    },
    approach: {
      fr: "Développement avec TypeScript, Next.js, React et Prisma. Le projet relie interface utilisateur et gestion des données.",
      en: "Built with TypeScript, Next.js, React, and Prisma, connecting the user interface with data management.",
    },
    evaluation: {
      fr: "Les fonctions d’IA détaillées ne sont pas confirmées. Ce portfolio ne revendique ni reconnaissance d’aliments ni recommandations médicales.",
      en: "Detailed AI features have not been confirmed. This portfolio does not claim food recognition or medical recommendations.",
    },
    flow: ["Interface", "Application", "Prisma", "Data"],
  },
  {
    slug: "student-health",
    name: "Student Health",
    category: "software",
    featured: false,
    type: "public",
    github: repo("application-sante-etudiante-v1"),
    visual: "signal",
    stack: ["Flutter", "Dart", "Firebase"],
    description: {
      fr: "Un projet mobile autour des services de santé étudiante.",
      en: "A mobile project addressing student health services.",
    },
    context: {
      fr: "Projet d’application mobile consacré à la santé étudiante.",
      en: "A mobile application project focused on student health.",
    },
    approach: {
      fr: "Le CV fourni décrit un socle Flutter, Dart et Firebase. Les détails fonctionnels sont à consulter dans le dépôt public.",
      en: "The supplied CV describes a Flutter, Dart, and Firebase stack. Consult the public repository for functional details.",
    },
    evaluation: {
      fr: "Aucune fonctionnalité clinique, validation médicale ou mise en production n’est revendiquée.",
      en: "No clinical functionality, medical validation, or production deployment is claimed.",
    },
    flow: ["Flutter", "Application", "Firebase"],
  },
  {
    slug: "student-management",
    name: "Student Management",
    category: "software",
    featured: false,
    type: "public",
    github: repo("gestion_etudiant_php"),
    visual: "grid",
    stack: ["PHP", "Laravel"],
    description: {
      fr: "Une plateforme web de gestion des étudiants avec PHP et Laravel.",
      en: "A web-based student management platform with PHP and Laravel.",
    },
    context: {
      fr: "Projet de développement web appliqué à la gestion des étudiants.",
      en: "A web development project applied to student management.",
    },
    approach: {
      fr: "Application construite avec PHP et Laravel. Le dépôt permet d’examiner la structure et les choix d’implémentation.",
      en: "An application built with PHP and Laravel. The repository provides insight into structure and implementation choices.",
    },
    evaluation: {
      fr: "Le périmètre détaillé et les tests sont à vérifier dans le dépôt. Aucun nombre d’utilisateurs ni résultat opérationnel n’est publié.",
      en: "Verify detailed scope and tests in the repository. No user counts or operational results are published.",
    },
    flow: ["Web interface", "Laravel", "Data"],
  },
  {
    slug: "school-management",
    name: "School Management",
    category: "software",
    featured: false,
    type: "public",
    github: repo("gestion_decole_v1"),
    visual: "grid",
    stack: ["Java", "OOP"],
    description: {
      fr: "Une application de gestion scolaire développée en Java.",
      en: "A school management application built in Java.",
    },
    context: {
      fr: "Un projet d’ingénierie logicielle autour de la gestion scolaire.",
      en: "A software engineering project focused on school management.",
    },
    approach: {
      fr: "Développement en Java pour mettre en pratique la structuration d’une application et les concepts de programmation orientée objet.",
      en: "Java development to practice application structure and object-oriented programming concepts.",
    },
    evaluation: {
      fr: "Les fonctionnalités et conditions d’exécution sont à consulter dans le dépôt public.",
      en: "Consult the public repository for functionality and execution requirements.",
    },
    flow: ["Interface", "Java application", "Domain model"],
  },
  {
    slug: "cpp-rpg",
    name: "C++ RPG",
    category: "software",
    featured: false,
    type: "public",
    github: repo("project_cpp_v3"),
    visual: "grid",
    stack: ["C++", "OOP", "Graphics"],
    description: {
      fr: "Un jeu de rôle pour explorer la programmation objet et graphique.",
      en: "A role-playing game exploring object-oriented and graphical programming.",
    },
    context: {
      fr: "Projet de jeu RPG développé en C++ pour appliquer les fondamentaux logiciels à un système interactif.",
      en: "An RPG game developed in C++ to apply software foundations to an interactive system.",
    },
    approach: {
      fr: "Programmation orientée objet et concepts de programmation graphique. Le dépôt public permet d’explorer l’implémentation.",
      en: "Object-oriented programming and graphical programming concepts. The public repository allows implementation exploration.",
    },
    evaluation: {
      fr: "Aucun moteur, contenu de jeu ou niveau de performance non confirmé n’est annoncé.",
      en: "No unconfirmed game engine, game content, or performance level is claimed.",
    },
    flow: ["Input", "Game objects", "Game loop", "Rendering"],
  },
];
