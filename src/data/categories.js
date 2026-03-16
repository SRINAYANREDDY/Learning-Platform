export const categories = [
  {
    id: 'web',
    title: 'Web Development',
    icon: '🌐',
    color: '#3b82f6',
    desc: 'Master frontend & backend technologies to build modern web applications.',
    tags: ['HTML/CSS', 'JavaScript', 'React', 'Node.js'],
    fullDesc: 'Everything you need to become a full-stack web developer — from HTML basics to deploying production apps.',

    videos: [
      { title: 'HTML & CSS Full Course for Beginners', channel: 'Dave Gray', level: 'Beginner', duration: '11h', url: 'https://www.youtube.com/watch?v=mU6anWqZJcc', thumb: 'https://img.youtube.com/vi/mU6anWqZJcc/mqdefault.jpg' },
      { title: 'JavaScript Full Course – freeCodeCamp', channel: 'freeCodeCamp', level: 'Beginner', duration: '8h', url: 'https://www.youtube.com/watch?v=jS4aFq5-91M', thumb: 'https://img.youtube.com/vi/jS4aFq5-91M/mqdefault.jpg' },
      { title: 'React JS Full Course 2024', channel: 'Dave Gray', level: 'Intermediate', duration: '9h', url: 'https://www.youtube.com/watch?v=RVFAyFWO4go', thumb: 'https://img.youtube.com/vi/RVFAyFWO4go/mqdefault.jpg' },
      { title: 'Node.js and Express.js Full Course', channel: 'freeCodeCamp', level: 'Intermediate', duration: '8h', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE', thumb: 'https://img.youtube.com/vi/Oe421EPjeBE/mqdefault.jpg' },
      { title: 'Next.js 14 Full Course', channel: 'JavaScript Mastery', level: 'Advanced', duration: '5h', url: 'https://www.youtube.com/watch?v=wm5gMKuwSYk', thumb: 'https://img.youtube.com/vi/wm5gMKuwSYk/mqdefault.jpg' },
      { title: 'CSS Grid & Flexbox for Responsive Design', channel: 'Kevin Powell', level: 'Beginner', duration: '3h', url: 'https://www.youtube.com/watch?v=u044iM9xsWU', thumb: 'https://img.youtube.com/vi/u044iM9xsWU/mqdefault.jpg' },
    ],

    platforms: [
      { name: 'freeCodeCamp', logo: '🏕️', desc: 'Free full-stack curriculum with certifications.', url: 'https://www.freecodecamp.org', tags: ['Free', 'Certification', 'Projects'] },
      { name: 'The Odin Project', logo: '🔱', desc: 'Open-source full-stack web development path.', url: 'https://www.theodinproject.com', tags: ['Free', 'Full-Stack', 'Community'] },
      { name: 'MDN Web Docs', logo: '📘', desc: 'Official reference docs for HTML, CSS & JS.', url: 'https://developer.mozilla.org', tags: ['Free', 'Reference', 'Official'] },
      { name: 'Frontend Masters', logo: '🎓', desc: 'Expert-led courses on frontend engineering.', url: 'https://frontendmasters.com', tags: ['Paid', 'Expert', 'Deep-dive'] },
      { name: 'Scrimba', logo: '💻', desc: 'Interactive coding platform with live code editor.', url: 'https://scrimba.com', tags: ['Interactive', 'React', 'JS'] },
      { name: 'CSS-Tricks', logo: '🎨', desc: 'Tips, guides, and tricks for CSS.', url: 'https://css-tricks.com', tags: ['Free', 'CSS', 'Blog'] },
    ],

    roadmap: [
      { phase: 'Phase 1', title: 'HTML & CSS Basics', duration: '3 weeks', items: ['HTML structure, tags, semantics', 'CSS selectors, box model, flexbox', 'Responsive design & media queries', 'Build a personal portfolio page'] },
      { phase: 'Phase 2', title: 'JavaScript Fundamentals', duration: '4 weeks', items: ['Variables, data types, functions', 'DOM manipulation & events', 'Async JS: callbacks, promises, async/await', 'Fetch API & working with REST APIs'] },
      { phase: 'Phase 3', title: 'React & State Management', duration: '5 weeks', items: ['React components, props, hooks', 'State management with useState & useReducer', 'Redux Toolkit & Context API', 'React Router for navigation'] },
      { phase: 'Phase 4', title: 'Backend & Databases', duration: '4 weeks', items: ['Node.js fundamentals & npm', 'Express.js REST API development', 'MongoDB with Mongoose ORM', 'Authentication with JWT & bcrypt'] },
      { phase: 'Phase 5', title: 'Deployment & DevOps', duration: '2 weeks', items: ['Git & GitHub workflows', 'Deploy frontend to Vercel/Netlify', 'Deploy backend to Render/Railway', 'CI/CD basics with GitHub Actions'] },
    ],

    notes: [
      { icon: '📐', title: 'Box Model', body: 'Every HTML element is a box with content, padding, border, and margin. Use box-sizing: border-box to include padding and border in element width.' },
      { icon: '⚡', title: 'Event Loop', body: 'JavaScript is single-threaded. The event loop processes async callbacks from the queue when the call stack is empty, enabling non-blocking I/O.' },
      { icon: '🔄', title: 'React Re-renders', body: 'React re-renders a component when state or props change. Use React.memo, useMemo, and useCallback to prevent unnecessary renders.' },
      { icon: '🔐', title: 'REST vs GraphQL', body: 'REST uses multiple endpoints for different resources. GraphQL uses a single endpoint where clients query exactly the data they need.' },
      { icon: '📦', title: 'npm Essentials', body: 'package.json tracks dependencies. Use `npm install` for dependencies and `npm install --save-dev` for dev-only tools like linters.' },
      { icon: '🎯', title: 'CSS Specificity', body: 'Specificity order: inline styles > IDs > classes/attributes > elements. Use BEM naming convention to keep styles manageable.' },
    ],

    quiz: [
      { q: 'What does CSS stand for?', opts: ['Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style System', 'Colorful Style Scripts'], ans: 1, exp: 'CSS stands for Cascading Style Sheets — it describes how HTML elements should be displayed on screen.' },
      { q: 'Which hook is used to manage side effects in React?', opts: ['useState', 'useRef', 'useEffect', 'useContext'], ans: 2, exp: 'useEffect runs side effects like API calls, subscriptions, and DOM mutations after rendering.' },
      { q: 'What is the purpose of the "async/await" syntax in JavaScript?', opts: ['To declare class methods', 'To write synchronous code that looks async', 'To write asynchronous code in a synchronous style', 'To improve CSS animations'], ans: 2, exp: 'async/await makes asynchronous code easier to read and write by allowing you to await Promise results.' },
      { q: 'What HTTP status code means "Not Found"?', opts: ['200', '301', '403', '404'], ans: 3, exp: '404 Not Found indicates the requested resource could not be found on the server.' },
      { q: 'Which array method creates a new array with results of calling a function on every element?', opts: ['filter()', 'forEach()', 'map()', 'reduce()'], ans: 2, exp: 'map() creates a new array by transforming each element with a callback function.' },
    ],
  },

  {
    id: 'cloud',
    title: 'Cloud Computing',
    icon: '☁️',
    color: '#06b6d4',
    desc: 'Learn AWS, Azure & GCP to architect scalable cloud infrastructure.',
    tags: ['AWS', 'Azure', 'GCP', 'DevOps'],
    fullDesc: 'From cloud fundamentals to advanced architecture patterns — get certified and build real cloud solutions.',

    videos: [
      { title: 'AWS Certified Cloud Practitioner Full Course', channel: 'freeCodeCamp', level: 'Beginner', duration: '13h', url: 'https://www.youtube.com/watch?v=SOTamWNgDKc', thumb: 'https://img.youtube.com/vi/SOTamWNgDKc/mqdefault.jpg' },
      { title: 'Azure Fundamentals AZ-900 Full Course', channel: 'freeCodeCamp', level: 'Beginner', duration: '11h', url: 'https://www.youtube.com/watch?v=NKEFWyqJ5XA', thumb: 'https://img.youtube.com/vi/NKEFWyqJ5XA/mqdefault.jpg' },
      { title: 'Docker Tutorial for Beginners', channel: 'TechWorld with Nana', level: 'Beginner', duration: '3h', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', thumb: 'https://img.youtube.com/vi/3c-iBn73dDE/mqdefault.jpg' },
      { title: 'Kubernetes Tutorial for Beginners', channel: 'TechWorld with Nana', level: 'Intermediate', duration: '4h', url: 'https://www.youtube.com/watch?v=X48VuDVv0do', thumb: 'https://img.youtube.com/vi/X48VuDVv0do/mqdefault.jpg' },
      { title: 'Terraform Course – Automate your AWS cloud infrastructure', channel: 'freeCodeCamp', level: 'Intermediate', duration: '2.5h', url: 'https://www.youtube.com/watch?v=SLB_c_ayRMo', thumb: 'https://img.youtube.com/vi/SLB_c_ayRMo/mqdefault.jpg' },
      { title: 'AWS Solutions Architect Full Course', channel: 'Stephane Maarek', level: 'Advanced', duration: '27h', url: 'https://www.youtube.com/watch?v=Ia-UEYYR44s', thumb: 'https://img.youtube.com/vi/Ia-UEYYR44s/mqdefault.jpg' },
    ],

    platforms: [
      { name: 'AWS Skill Builder', logo: '🟠', desc: 'Official AWS training platform with free and paid courses.', url: 'https://skillbuilder.aws', tags: ['Official', 'Free tier', 'Certification'] },
      { name: 'A Cloud Guru', logo: '☁️', desc: 'Cloud certification courses for AWS, Azure, GCP.', url: 'https://acloudguru.com', tags: ['Paid', 'Hands-on', 'Labs'] },
      { name: 'Google Cloud Skills Boost', logo: '🔵', desc: 'Official GCP training with labs and quests.', url: 'https://cloudskillsboost.google', tags: ['Official', 'Free credits', 'Labs'] },
      { name: 'KodeKloud', logo: '🐳', desc: 'Hands-on DevOps and Cloud training platform.', url: 'https://kodekloud.com', tags: ['Hands-on', 'Docker', 'K8s'] },
      { name: 'Linux Foundation', logo: '🐧', desc: 'CKA, CKAD, and cloud-native certifications.', url: 'https://training.linuxfoundation.org', tags: ['Certification', 'K8s', 'Linux'] },
    ],

    roadmap: [
      { phase: 'Phase 1', title: 'Cloud Fundamentals', duration: '2 weeks', items: ['Cloud concepts: IaaS, PaaS, SaaS', 'AWS core services: EC2, S3, VPC, IAM', 'Regions, availability zones, CDN', 'Billing and cost management'] },
      { phase: 'Phase 2', title: 'Containerization', duration: '3 weeks', items: ['Docker images, containers, volumes', 'Docker Compose for multi-service apps', 'Container registries (ECR, Docker Hub)', 'Networking in Docker'] },
      { phase: 'Phase 3', title: 'Kubernetes', duration: '4 weeks', items: ['Pods, deployments, services, ingress', 'ConfigMaps, Secrets, persistent volumes', 'Helm charts for app packaging', 'EKS/GKE managed Kubernetes'] },
      { phase: 'Phase 4', title: 'Infrastructure as Code', duration: '3 weeks', items: ['Terraform state, providers, modules', 'AWS CloudFormation basics', 'Ansible for configuration management', 'GitOps with ArgoCD or Flux'] },
      { phase: 'Phase 5', title: 'Certifications', duration: '4 weeks', items: ['AWS Cloud Practitioner (entry)', 'AWS Solutions Architect Associate', 'CKA (Certified Kubernetes Administrator)', 'GCP Associate Cloud Engineer'] },
    ],

    notes: [
      { icon: '🏗️', title: 'Shared Responsibility Model', body: 'AWS secures the cloud infrastructure; YOU secure what is in the cloud — OS patches, data encryption, IAM policies, and network configs.' },
      { icon: '📦', title: 'S3 Storage Classes', body: 'Standard for frequent access, Infrequent Access (IA) for backups, Glacier for archiving. Choose based on access frequency to optimize costs.' },
      { icon: '🔐', title: 'IAM Best Practices', body: 'Use least privilege — grant only permissions needed. Never use root account for daily work. Enable MFA on all accounts.' },
      { icon: '🌐', title: 'VPC Networking', body: 'Public subnets have routes to the internet gateway. Private subnets use a NAT gateway to access the internet without being directly reachable.' },
      { icon: '📊', title: 'Auto Scaling', body: 'Define min, max, and desired capacity. Scaling policies trigger based on CloudWatch metrics like CPU utilization or request count.' },
      { icon: '⚡', title: 'Serverless with Lambda', body: 'No server management, pay per execution, scales automatically. Best for event-driven workloads, APIs, and scheduled jobs.' },
    ],

    quiz: [
      { q: 'What does "IaaS" stand for in cloud computing?', opts: ['Internet as a Service', 'Infrastructure as a Service', 'Integration as a Service', 'Instance as a Service'], ans: 1, exp: 'IaaS (Infrastructure as a Service) provides virtualized computing resources like VMs, storage, and networking over the internet.' },
      { q: 'Which AWS service is used for object storage?', opts: ['EC2', 'RDS', 'S3', 'Lambda'], ans: 2, exp: 'Amazon S3 (Simple Storage Service) provides scalable object storage for files, backups, and static website hosting.' },
      { q: 'What is the smallest unit of deployment in Kubernetes?', opts: ['Container', 'Pod', 'Node', 'Cluster'], ans: 1, exp: 'A Pod is the smallest deployable unit in Kubernetes, which can contain one or more tightly coupled containers.' },
      { q: 'What does Terraform primarily do?', opts: ['Monitors cloud costs', 'Provisions infrastructure using code', 'Deploys containers', 'Manages DNS records'], ans: 1, exp: 'Terraform is an IaC tool that lets you define and provision cloud infrastructure using declarative configuration files.' },
      { q: 'Which cloud model gives the most control to the user?', opts: ['SaaS', 'PaaS', 'IaaS', 'FaaS'], ans: 2, exp: 'IaaS gives users the most control — they manage OS, runtime, middleware, and apps while the provider handles hardware.' },
    ],
  },

  {
    id: 'data',
    title: 'Data Science',
    icon: '📊',
    color: '#10b981',
    desc: 'Analyze data, build models, and create visualizations with Python.',
    tags: ['Python', 'Pandas', 'ML', 'SQL'],
    fullDesc: 'Transform raw data into actionable insights using statistical analysis, machine learning, and visualization tools.',

    videos: [
      { title: 'Data Science Full Course for Beginners', channel: 'freeCodeCamp', level: 'Beginner', duration: '12h', url: 'https://www.youtube.com/watch?v=ua-CiDNNj30', thumb: 'https://img.youtube.com/vi/ua-CiDNNj30/mqdefault.jpg' },
      { title: 'Python for Data Science – Full Course', channel: 'freeCodeCamp', level: 'Beginner', duration: '12h', url: 'https://www.youtube.com/watch?v=LHBE6Q9XlzI', thumb: 'https://img.youtube.com/vi/LHBE6Q9XlzI/mqdefault.jpg' },
      { title: 'Pandas & Python for Data Analysis', channel: 'Keith Galli', level: 'Intermediate', duration: '4h', url: 'https://www.youtube.com/watch?v=vmEHCJofslg', thumb: 'https://img.youtube.com/vi/vmEHCJofslg/mqdefault.jpg' },
      { title: 'SQL Tutorial – Full Database Course', channel: 'freeCodeCamp', level: 'Beginner', duration: '4.5h', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', thumb: 'https://img.youtube.com/vi/HXV3zeQKqGY/mqdefault.jpg' },
      { title: 'Machine Learning with Python Full Course', channel: 'freeCodeCamp', level: 'Intermediate', duration: '10h', url: 'https://www.youtube.com/watch?v=tPYj3fFJGjk', thumb: 'https://img.youtube.com/vi/tPYj3fFJGjk/mqdefault.jpg' },
      { title: 'Data Visualization with Matplotlib & Seaborn', channel: 'Corey Schafer', level: 'Beginner', duration: '3h', url: 'https://www.youtube.com/watch?v=UO98lJQ3QGI', thumb: 'https://img.youtube.com/vi/UO98lJQ3QGI/mqdefault.jpg' },
    ],

    platforms: [
      { name: 'Kaggle', logo: '🏆', desc: 'Competitions, datasets, notebooks, and free courses.', url: 'https://www.kaggle.com', tags: ['Free', 'Competitions', 'Datasets'] },
      { name: 'Coursera – IBM Data Science', logo: '🎓', desc: 'IBM Data Science Professional Certificate program.', url: 'https://www.coursera.org/professional-certificates/ibm-data-science', tags: ['Certification', 'Paid', 'Guided'] },
      { name: 'DataCamp', logo: '📈', desc: 'Interactive data science and analytics courses.', url: 'https://www.datacamp.com', tags: ['Interactive', 'Paid', 'Tracks'] },
      { name: 'Mode Analytics', logo: '📊', desc: 'SQL and analytics practice with real datasets.', url: 'https://mode.com', tags: ['SQL', 'Analytics', 'Free'] },
      { name: 'Towards Data Science', logo: '✍️', desc: 'Community blog with tutorials and research.', url: 'https://towardsdatascience.com', tags: ['Blog', 'Free', 'Research'] },
    ],

    roadmap: [
      { phase: 'Phase 1', title: 'Python & Statistics', duration: '3 weeks', items: ['Python basics: lists, dicts, functions', 'NumPy for numerical computing', 'Descriptive statistics & probability', 'Jupyter Notebooks workflow'] },
      { phase: 'Phase 2', title: 'Data Wrangling', duration: '3 weeks', items: ['Pandas DataFrames, groupby, merge', 'Data cleaning: missing values, outliers', 'SQL: JOINs, subqueries, window functions', 'Web scraping with BeautifulSoup'] },
      { phase: 'Phase 3', title: 'Visualization', duration: '2 weeks', items: ['Matplotlib and Seaborn charts', 'Plotly for interactive dashboards', 'Tableau or Power BI basics', 'Storytelling with data principles'] },
      { phase: 'Phase 4', title: 'Machine Learning', duration: '5 weeks', items: ['Regression, classification, clustering', 'Scikit-learn pipelines and preprocessing', 'Model evaluation: cross-validation, metrics', 'Feature engineering and selection'] },
      { phase: 'Phase 5', title: 'Advanced & Deployment', duration: '4 weeks', items: ['Deep learning with TensorFlow/PyTorch', 'Time series analysis', 'ML model deployment with FastAPI', 'MLflow for experiment tracking'] },
    ],

    notes: [
      { icon: '🧮', title: 'Pandas vs NumPy', body: 'NumPy works with homogeneous numerical arrays for fast math. Pandas adds DataFrame structure with labeled columns and mixed types for tabular data.' },
      { icon: '📉', title: 'Overfitting', body: 'Model performs great on training data but poorly on new data. Fix with regularization (L1/L2), dropout, more data, or simpler models.' },
      { icon: '🔢', title: 'Train/Test Split', body: 'Typically 80% train, 20% test. Always split BEFORE any preprocessing to prevent data leakage from test set into your model.' },
      { icon: '📊', title: 'Correlation ≠ Causation', body: 'Two variables can correlate without one causing the other. Ice cream sales and drowning rates both rise in summer — both are caused by heat.' },
      { icon: '🎯', title: 'Feature Scaling', body: 'Algorithms like KNN, SVM, and linear regression are sensitive to scale. Use StandardScaler (z-score) or MinMaxScaler before training.' },
      { icon: '🌲', title: 'Ensemble Methods', body: 'Random Forest = many decision trees trained on random subsets. Gradient Boosting = trees trained sequentially, each correcting previous errors.' },
    ],

    quiz: [
      { q: 'What Pandas function is used to view the first few rows of a DataFrame?', opts: ['df.first()', 'df.head()', 'df.top()', 'df.show()'], ans: 1, exp: 'df.head(n) returns the first n rows of a DataFrame. Default is 5 rows.' },
      { q: 'What does the "train-test split" mean in machine learning?', opts: ['Splitting data into features and labels', 'Dividing data for training and evaluation', 'Splitting a neural network into layers', 'Separating valid and invalid data'], ans: 1, exp: 'We split data so the model trains on one portion and is evaluated on unseen data to test generalization.' },
      { q: 'Which metric is most appropriate for an imbalanced classification problem?', opts: ['Accuracy', 'Mean Squared Error', 'F1 Score', 'R-squared'], ans: 2, exp: 'F1 Score balances precision and recall, making it better than accuracy when class distribution is imbalanced.' },
      { q: 'What SQL keyword is used to filter groups?', opts: ['WHERE', 'HAVING', 'FILTER', 'GROUP BY'], ans: 1, exp: 'HAVING filters groups after GROUP BY, whereas WHERE filters rows before grouping.' },
      { q: 'What is "overfitting" in machine learning?', opts: ['Model is too simple to learn patterns', 'Model memorizes training data but fails on new data', 'Model takes too long to train', 'Model uses too many features'], ans: 1, exp: 'Overfitting occurs when a model learns noise and specific patterns in training data, reducing generalization.' },
    ],
  },

  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: '🤖',
    color: '#8b5cf6',
    desc: 'Build intelligent systems with deep learning, NLP, and generative AI.',
    tags: ['PyTorch', 'TensorFlow', 'LLMs', 'GenAI'],
    fullDesc: 'From neural network fundamentals to cutting-edge LLMs — learn to build and deploy AI systems that think.',

    videos: [
      { title: 'Neural Networks: Zero to Hero – Andrej Karpathy', channel: 'Andrej Karpathy', level: 'Intermediate', duration: '8h', url: 'https://www.youtube.com/watch?v=VMj-3S1tku0', thumb: 'https://img.youtube.com/vi/VMj-3S1tku0/mqdefault.jpg' },
      { title: 'Deep Learning Specialization Overview', channel: 'DeepLearning.AI', level: 'Intermediate', duration: '4h', url: 'https://www.youtube.com/watch?v=CS4cs9xVecg', thumb: 'https://img.youtube.com/vi/CS4cs9xVecg/mqdefault.jpg' },
      { title: 'PyTorch for Deep Learning – Full Course', channel: 'freeCodeCamp', level: 'Intermediate', duration: '25h', url: 'https://www.youtube.com/watch?v=V_xro1bcAuA', thumb: 'https://img.youtube.com/vi/V_xro1bcAuA/mqdefault.jpg' },
      { title: 'Large Language Models – Illustrated Guide', channel: '3Blue1Brown', level: 'Beginner', duration: '1h', url: 'https://www.youtube.com/watch?v=wjZofJX0v4M', thumb: 'https://img.youtube.com/vi/wjZofJX0v4M/mqdefault.jpg' },
      { title: 'LangChain Full Course – Build LLM Apps', channel: 'freeCodeCamp', level: 'Advanced', duration: '5h', url: 'https://www.youtube.com/watch?v=lG7Uxts9SXs', thumb: 'https://img.youtube.com/vi/lG7Uxts9SXs/mqdefault.jpg' },
      { title: 'Generative AI for Beginners – Microsoft', channel: 'Microsoft Developer', level: 'Beginner', duration: '6h', url: 'https://www.youtube.com/watch?v=meSy2lLOxAE', thumb: 'https://img.youtube.com/vi/meSy2lLOxAE/mqdefault.jpg' },
    ],

    platforms: [
      { name: 'fast.ai', logo: '🚀', desc: 'Practical deep learning — top-down teaching approach.', url: 'https://www.fast.ai', tags: ['Free', 'Practical', 'PyTorch'] },
      { name: 'DeepLearning.AI', logo: '🧠', desc: 'Andrew Ng\'s AI courses and specializations.', url: 'https://www.deeplearning.ai', tags: ['Coursera', 'Certification', 'Andrew Ng'] },
      { name: 'Hugging Face', logo: '🤗', desc: 'Open-source ML models, datasets, and spaces.', url: 'https://huggingface.co', tags: ['Free', 'Models', 'Transformers'] },
      { name: 'Google AI Studio', logo: '🔮', desc: 'Build with Gemini and Google AI models.', url: 'https://aistudio.google.com', tags: ['Free tier', 'Gemini', 'API'] },
      { name: 'Papers With Code', logo: '📄', desc: 'Latest AI research with open-source code.', url: 'https://paperswithcode.com', tags: ['Research', 'Free', 'SOTA'] },
    ],

    roadmap: [
      { phase: 'Phase 1', title: 'Math Foundations', duration: '3 weeks', items: ['Linear algebra: vectors, matrices, transformations', 'Calculus: derivatives and gradients', 'Probability and Bayes theorem', 'Information theory basics'] },
      { phase: 'Phase 2', title: 'Classical ML', duration: '3 weeks', items: ['Supervised and unsupervised learning', 'Regression, SVM, decision trees, ensembles', 'Model evaluation and validation', 'Feature engineering techniques'] },
      { phase: 'Phase 3', title: 'Deep Learning', duration: '5 weeks', items: ['Neural networks, backpropagation', 'CNNs for computer vision', 'RNNs and LSTMs for sequences', 'Batch norm, dropout, regularization'] },
      { phase: 'Phase 4', title: 'Transformers & LLMs', duration: '4 weeks', items: ['Attention mechanism and self-attention', 'BERT, GPT architecture deep dive', 'Fine-tuning pre-trained models', 'RAG: Retrieval Augmented Generation'] },
      { phase: 'Phase 5', title: 'MLOps & Deployment', duration: '3 weeks', items: ['FastAPI for model serving', 'Docker for ML containerization', 'MLflow experiment tracking', 'Monitor model drift in production'] },
    ],

    notes: [
      { icon: '🔁', title: 'Backpropagation', body: 'Gradients flow backwards through the network using the chain rule. Each weight is updated proportionally to its contribution to the error.' },
      { icon: '👁️', title: 'Attention Mechanism', body: 'Allows models to focus on relevant parts of the input. For each token, attention scores determine how much to "attend" to every other token.' },
      { icon: '🎲', title: 'Gradient Descent', body: 'Minimizes loss by moving parameters in the direction of the negative gradient. Learning rate controls step size — too high diverges, too low converges slowly.' },
      { icon: '🏗️', title: 'Transfer Learning', body: 'Pre-trained models learn rich representations. Fine-tune only the last few layers on your task to get great results with little data and compute.' },
      { icon: '💬', title: 'Tokenization', body: 'LLMs operate on tokens (subword chunks), not words. "unbelievable" might be 3 tokens. This affects context length and cost calculations.' },
      { icon: '🌡️', title: 'Temperature in LLMs', body: 'Controls randomness of predictions. Low temperature (0.1) = deterministic and focused. High temperature (1.5) = creative and diverse outputs.' },
    ],

    quiz: [
      { q: 'What is the purpose of an activation function in a neural network?', opts: ['To initialize weights', 'To introduce non-linearity', 'To normalize inputs', 'To reduce overfitting'], ans: 1, exp: 'Activation functions like ReLU add non-linearity, enabling neural networks to learn complex, non-linear patterns.' },
      { q: 'What does "fine-tuning" a pre-trained model mean?', opts: ['Training a model from scratch', 'Adjusting architecture design', 'Continuing training on domain-specific data', 'Reducing model size'], ans: 2, exp: 'Fine-tuning adapts a pre-trained model to a new task by training further on task-specific data, leveraging existing knowledge.' },
      { q: 'What is RAG in the context of LLMs?', opts: ['Recursive Attention Generation', 'Retrieval Augmented Generation', 'Regularized Auto Generation', 'Random Attention Gating'], ans: 1, exp: 'RAG retrieves relevant documents at inference time and feeds them as context to the LLM, reducing hallucinations.' },
      { q: 'Which optimizer is most commonly used for training deep learning models?', opts: ['Gradient Descent', 'Adam', 'Newton\'s Method', 'Adagrad'], ans: 1, exp: 'Adam (Adaptive Moment Estimation) combines momentum and adaptive learning rates, making it robust and widely used.' },
      { q: 'What does a CNN\'s convolutional layer primarily detect?', opts: ['Temporal patterns', 'Statistical correlations', 'Local spatial features like edges', 'Global semantic meaning'], ans: 2, exp: 'Convolutional layers apply learned filters to detect local patterns — early layers detect edges, later layers detect complex shapes.' },
    ],
  },

  {
    id: 'security',
    title: 'Cyber Security',
    icon: '🔐',
    color: '#ef4444',
    desc: 'Protect systems and networks with ethical hacking and security engineering.',
    tags: ['Networking', 'Pentesting', 'Cryptography', 'CTF'],
    fullDesc: 'Learn offensive and defensive security skills to protect modern digital infrastructure from cyber threats.',

    videos: [
      { title: 'Full Ethical Hacking Course – Network Penetration Testing', channel: 'freeCodeCamp', level: 'Beginner', duration: '15h', url: 'https://www.youtube.com/watch?v=3Kq1MIfTWCE', thumb: 'https://img.youtube.com/vi/3Kq1MIfTWCE/mqdefault.jpg' },
      { title: 'CompTIA Security+ Full Course', channel: 'Professor Messer', level: 'Beginner', duration: '14h', url: 'https://www.youtube.com/watch?v=9Hd8QJmZykU', thumb: 'https://img.youtube.com/vi/9Hd8QJmZykU/mqdefault.jpg' },
      { title: 'Web Application Penetration Testing', channel: 'TCM Security', level: 'Intermediate', duration: '11h', url: 'https://www.youtube.com/watch?v=qzPnFwRjPVo', thumb: 'https://img.youtube.com/vi/qzPnFwRjPVo/mqdefault.jpg' },
      { title: 'Networking for Beginners – TCP/IP', channel: 'Professor Messer', level: 'Beginner', duration: '4h', url: 'https://www.youtube.com/watch?v=qiQR5rTSshw', thumb: 'https://img.youtube.com/vi/qiQR5rTSshw/mqdefault.jpg' },
      { title: 'Linux for Ethical Hackers', channel: 'freeCodeCamp', level: 'Beginner', duration: '5h', url: 'https://www.youtube.com/watch?v=U1w4T03B30I', thumb: 'https://img.youtube.com/vi/U1w4T03B30I/mqdefault.jpg' },
    ],

    platforms: [
      { name: 'TryHackMe', logo: '🎯', desc: 'Gamified cybersecurity labs for all skill levels.', url: 'https://tryhackme.com', tags: ['Free tier', 'Guided', 'Beginner-friendly'] },
      { name: 'Hack The Box', logo: '📦', desc: 'Real-world penetration testing labs and challenges.', url: 'https://www.hackthebox.com', tags: ['Intermediate', 'CTF', 'Labs'] },
      { name: 'OWASP', logo: '🛡️', desc: 'Open standard for web application security.', url: 'https://owasp.org', tags: ['Free', 'Standard', 'Web Security'] },
      { name: 'PortSwigger Web Academy', logo: '🕷️', desc: 'Free web security training by Burp Suite creators.', url: 'https://portswigger.net/web-security', tags: ['Free', 'Web', 'Practical'] },
      { name: 'Cybrary', logo: '📚', desc: 'Cybersecurity courses and certification prep.', url: 'https://www.cybrary.it', tags: ['Free tier', 'Certification', 'Career'] },
    ],

    roadmap: [
      { phase: 'Phase 1', title: 'Foundations', duration: '3 weeks', items: ['Networking: TCP/IP, DNS, HTTP/S, OSI model', 'Linux command line & bash scripting', 'Virtual machines and lab setup', 'Basic Python for security scripts'] },
      { phase: 'Phase 2', title: 'Defensive Security', duration: '3 weeks', items: ['Firewalls, IDS/IPS, SIEM systems', 'Log analysis and threat hunting', 'Incident response process', 'Vulnerability scanning with Nessus'] },
      { phase: 'Phase 3', title: 'Offensive Security', duration: '4 weeks', items: ['Reconnaissance: OSINT, Nmap, Shodan', 'Exploitation with Metasploit', 'Password attacks and privilege escalation', 'Web hacking: SQLi, XSS, IDOR'] },
      { phase: 'Phase 4', title: 'Web & App Security', duration: '3 weeks', items: ['OWASP Top 10 vulnerabilities', 'Burp Suite for web app testing', 'API security testing', 'Secure code review basics'] },
      { phase: 'Phase 5', title: 'Certifications', duration: '4 weeks', items: ['CompTIA Security+ for blue team', 'eJPT (entry-level pentest)', 'OSCP (advanced offensive security)', 'CEH – Certified Ethical Hacker'] },
    ],

    notes: [
      { icon: '🧱', title: 'CIA Triad', body: 'Confidentiality (only authorized access), Integrity (data not altered), Availability (systems accessible when needed). These are the three core security goals.' },
      { icon: '🕸️', title: 'OWASP Top 10', body: 'The most critical web security risks including: SQL injection, broken auth, XSS, insecure direct object references, and security misconfigurations.' },
      { icon: '🔑', title: 'Public Key Cryptography', body: 'Uses a key pair: public key encrypts data, private key decrypts. RSA and ECC are common algorithms. Used in TLS/SSL, SSH, and code signing.' },
      { icon: '🎭', title: 'Social Engineering', body: 'Manipulating people rather than systems — phishing emails, pretexting, baiting. The human is often the weakest link in any security chain.' },
      { icon: '🔍', title: 'SQL Injection', body: 'Inserting malicious SQL into input fields to manipulate database queries. Always use parameterized queries or prepared statements to prevent this.' },
      { icon: '🛡️', title: 'Defense in Depth', body: 'Layer multiple security controls so that if one layer fails, others still protect the system — firewall + WAF + IDS + encryption + MFA.' },
    ],

    quiz: [
      { q: 'What does "SQL Injection" allow an attacker to do?', opts: ['Crash the web server', 'Manipulate database queries', 'Steal SSL certificates', 'Bypass firewalls'], ans: 1, exp: 'SQL injection inserts malicious SQL code into input fields, allowing attackers to read, modify, or delete database data.' },
      { q: 'What does "XSS" stand for?', opts: ['Cross-Site Scripting', 'External System Security', 'Cross-Server Sharing', 'Extended Security Scan'], ans: 0, exp: 'Cross-Site Scripting (XSS) injects malicious scripts into web pages viewed by other users.' },
      { q: 'Which port does HTTPS typically run on?', opts: ['80', '443', '8080', '22'], ans: 1, exp: 'HTTPS (HTTP Secure) uses port 443 by default. Regular HTTP uses port 80.' },
      { q: 'What is a "man-in-the-middle" attack?', opts: ['Attacking a server directly', 'Intercepting communication between two parties', 'Guessing passwords', 'Flooding a server with requests'], ans: 1, exp: 'A MITM attack intercepts and potentially alters communication between two parties without their knowledge.' },
      { q: 'What is the purpose of a VPN?', opts: ['Speed up internet connection', 'Block all incoming connections', 'Encrypt traffic and mask IP address', 'Filter malware from downloads'], ans: 2, exp: 'A VPN creates an encrypted tunnel for your internet traffic and hides your real IP address from servers.' },
    ],
  },

  {
    id: 'startup',
    title: 'Startups',
    icon: '🚀',
    color: '#f59e0b',
    desc: 'Learn to build, launch, and scale startups from idea to product-market fit.',
    tags: ['Product', 'Growth', 'Fundraising', 'Lean'],
    fullDesc: 'Everything founders need — from validating ideas and building MVPs to raising funding and achieving scale.',

    videos: [
      { title: 'How to Start a Startup – Sam Altman (Y Combinator)', channel: 'Y Combinator', level: 'Beginner', duration: '8h', url: 'https://www.youtube.com/watch?v=CBYhVcO4WgI', thumb: 'https://img.youtube.com/vi/CBYhVcO4WgI/mqdefault.jpg' },
      { title: 'The Lean Startup by Eric Ries – Animated Summary', channel: 'FightMediocrity', level: 'Beginner', duration: '15m', url: 'https://www.youtube.com/watch?v=fEvKo90qBns', thumb: 'https://img.youtube.com/vi/fEvKo90qBns/mqdefault.jpg' },
      { title: 'How to Get Startup Ideas – Paul Graham', channel: 'Y Combinator', level: 'Beginner', duration: '1h', url: 'https://www.youtube.com/watch?v=Th8JoIan4dg', thumb: 'https://img.youtube.com/vi/Th8JoIan4dg/mqdefault.jpg' },
      { title: 'Startup Funding Explained – Seed, Series A, B, C', channel: 'GaryVee', level: 'Beginner', duration: '30m', url: 'https://www.youtube.com/watch?v=677ZtSMr4-4', thumb: 'https://img.youtube.com/vi/677ZtSMr4-4/mqdefault.jpg' },
      { title: 'Product-Market Fit – How to Know You\'ve Got It', channel: 'Y Combinator', level: 'Intermediate', duration: '45m', url: 'https://www.youtube.com/watch?v=0LNQxT9LvM0', thumb: 'https://img.youtube.com/vi/0LNQxT9LvM0/mqdefault.jpg' },
      { title: 'How to Build an MVP', channel: 'Slidebean', level: 'Beginner', duration: '30m', url: 'https://www.youtube.com/watch?v=xPJoq_QVsY4', thumb: 'https://img.youtube.com/vi/xPJoq_QVsY4/mqdefault.jpg' },
    ],

    platforms: [
      { name: 'Y Combinator Library', logo: '🔶', desc: 'Essays, videos, and startup wisdom from YC partners.', url: 'https://www.ycombinator.com/library', tags: ['Free', 'Essays', 'YC'] },
      { name: 'Indie Hackers', logo: '👨‍💻', desc: 'Community of founders building profitable products.', url: 'https://www.indiehackers.com', tags: ['Free', 'Community', 'Bootstrapped'] },
      { name: 'Product Hunt', logo: '🐱', desc: 'Launch your product and get early adopters.', url: 'https://www.producthunt.com', tags: ['Launch', 'Community', 'Free'] },
      { name: 'First Round Review', logo: '📖', desc: 'Long-form tactical advice from top founders.', url: 'https://review.firstround.com', tags: ['Free', 'Blog', 'Tactics'] },
      { name: 'Stripe Atlas Guides', logo: '💳', desc: 'Guides on starting and running internet companies.', url: 'https://stripe.com/atlas/guides', tags: ['Free', 'Legal', 'Structure'] },
    ],

    roadmap: [
      { phase: 'Phase 1', title: 'Idea Validation', duration: '2 weeks', items: ['Problem discovery: talk to 20+ potential users', 'Build a problem hypothesis and test assumptions', 'Competitive analysis and positioning', 'Define your unique value proposition'] },
      { phase: 'Phase 2', title: 'MVP & Launch', duration: '4 weeks', items: ['Scope the smallest version that tests your hypothesis', 'Build or no-code your MVP quickly', 'Set up analytics (Mixpanel, Amplitude)', 'Launch on Product Hunt, Reddit, Indie Hackers'] },
      { phase: 'Phase 3', title: 'Traction & Growth', duration: '8 weeks', items: ['Nail one acquisition channel at a time', 'A/B test landing pages and onboarding', 'Build referral and word-of-mouth loops', 'Measure activation, retention, revenue'] },
      { phase: 'Phase 4', title: 'Fundraising', duration: '4 weeks', items: ['When to raise: post product-market fit signals', 'Build a compelling pitch deck (12 slides)', 'SAFE vs equity rounds explained', 'Find angels and approach YC/seed funds'] },
      { phase: 'Phase 5', title: 'Scaling', duration: 'Ongoing', items: ['Hire your first 10 people intentionally', 'Build repeatable sales and marketing processes', 'SOPs, culture, and operational excellence', 'Series A preparation and metrics benchmarks'] },
    ],

    notes: [
      { icon: '💡', title: 'Product-Market Fit', body: 'You have PMF when 40%+ of your users say they\'d be "very disappointed" if your product disappeared (Sean Ellis test). Build before you scale.' },
      { icon: '🔄', title: 'Build-Measure-Learn', body: 'The Lean Startup loop: Build an MVP → Measure key metrics → Learn what works → Repeat. The goal is validated learning, not shipping features.' },
      { icon: '📊', title: 'North Star Metric', body: 'One metric that best captures the core value you deliver. Airbnb = nights booked. Facebook = DAU. Slack = messages sent per team. Align everything to it.' },
      { icon: '💰', title: 'SAFE vs Convertible Note', body: 'SAFE (Simple Agreement for Future Equity) has no interest or maturity date. Convertible notes accrue interest. YC-backed SAFEs are now industry standard.' },
      { icon: '🎯', title: 'Jobs To Be Done', body: 'People don\'t buy products — they hire them to do a job. Understand the "job" deeply: "When I [situation], I want to [motivation], so I can [outcome]".' },
      { icon: '📈', title: 'Pirate Metrics (AARRR)', body: 'Acquisition → Activation → Retention → Referral → Revenue. Fix each stage in order — there\'s no point optimizing referral if users don\'t activate.' },
    ],

    quiz: [
      { q: 'What is an MVP?', opts: ['Most Valuable Product', 'Minimum Viable Product', 'Market Value Proposition', 'Minimal Version Plan'], ans: 1, exp: 'MVP (Minimum Viable Product) is the simplest version of a product that lets you test your core hypothesis with real users.' },
      { q: 'What does "product-market fit" mean?', opts: ['Your product has great marketing', 'You found a market willing to pay for your product', 'Your product is technically superior', 'You have a large team'], ans: 1, exp: 'Product-market fit means your product solves a real problem well enough that customers actively want it and tell others.' },
      { q: 'What is a SAFE in startup fundraising?', opts: ['Secure Agreement For Equity', 'Simple Agreement for Future Equity', 'Standard Application For Equity', 'Startup Accelerator Funding Entity'], ans: 1, exp: 'A SAFE lets investors put money in now in exchange for equity later (usually at the next priced round). Created by Y Combinator.' },
      { q: 'According to the Lean Startup methodology, what is the core loop?', opts: ['Plan → Execute → Review', 'Build → Measure → Learn', 'Ideate → Prototype → Test', 'Research → Build → Launch'], ans: 1, exp: 'Build-Measure-Learn is the core feedback loop of the Lean Startup — build experiments, measure results, learn and iterate.' },
      { q: 'What does "churn rate" measure?', opts: ['How fast your team grows', 'Rate of new customer acquisition', 'Percentage of customers who stop using your product', 'Revenue growth month-over-month'], ans: 2, exp: 'Churn rate is the percentage of customers who cancel or stop using your product in a given period. High churn kills growth.' },
    ],
  },
];
