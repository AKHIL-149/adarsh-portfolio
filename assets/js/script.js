// Navigation Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active Navigation on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Create mailto link as fallback
    const mailtoLink = `mailto:adarshkandoth.us@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;

    // Show success message
    formStatus.textContent = 'Thank you for your message! Opening your email client...';
    formStatus.className = 'form-status success';

    // Open mailto link
    setTimeout(() => {
        window.location.href = mailtoLink;
    }, 1000);

    // Reset form
    contactForm.reset();

    // Hide status after 5 seconds
    setTimeout(() => {
        formStatus.style.display = 'none';
    }, 5000);
});

// Project Modal Functions
function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');

    const projectData = {
        healthcare: {
            title: 'Healthcare Data Analysis for Predictive Diabetes Insights',
            subtitle: 'Machine Learning for Healthcare',
            course: 'DS-542 Python in Data Science',
            overview: 'Developed a comprehensive machine learning model to predict diabetes risk using healthcare data. This project demonstrates the application of data science in healthcare for early disease detection and preventive care, achieving exceptional accuracy through advanced ensemble methods.',
            challenge: 'Healthcare organizations need effective tools to identify patients at high risk of developing diabetes to enable early intervention and reduce long-term healthcare costs. The challenge was to build a highly accurate model that could reliably identify at-risk patients from various health indicators.',
            solution: 'Built a predictive model using Python and machine learning algorithms, with extensive data preprocessing including label encoding for categorical variables. Implemented multiple algorithms and optimized a Tuned Random Forest model that achieved outstanding performance metrics.',
            technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest', 'Label Encoding', 'Data Visualization', 'Matplotlib', 'Seaborn'],
            keyFeatures: [
                'Comprehensive data preprocessing with label encoding for categorical variables',
                'Exploratory Data Analysis (EDA) with histograms and distribution analysis',
                'Feature engineering and correlation analysis to identify key risk factors',
                'Multiple ML algorithm comparison (Logistic Regression, Random Forest, Tuned Random Forest)',
                'Hyperparameter tuning for optimal model performance',
                'Model evaluation using accuracy, precision, recall, and F1-score',
                'Detailed visualization of feature importance and prediction distributions'
            ],
            results: [
                'Achieved 99.89% prediction accuracy with Tuned Random Forest model',
                'Standard Random Forest achieved 99.48% accuracy',
                'Identified critical health indicators correlated with diabetes risk',
                'Created comprehensive EDA visualizations including histograms and model comparison charts',
                'Developed highly reliable prediction system with minimal false negatives'
            ],
            impact: 'This model can help healthcare providers prioritize high-risk patients for screening and intervention with near-perfect accuracy, potentially improving patient outcomes while significantly reducing healthcare costs through early detection and preventive care.',
            visualizations: [
                'Model comparison bar chart showing Logistic Regression, Random Forest, and Tuned Random Forest accuracy metrics',
                'Exploratory Data Analysis (EDA) histograms displaying distribution of key health indicators',
                'Feature importance charts identifying critical diabetes risk factors',
                'Confusion matrix visualizations demonstrating prediction performance'
            ],
            images: [
                { src: 'assets/images/projects/healthcare/model-comparison.png', alt: 'Model Comparison - 99.89% Accuracy' },
                { src: 'assets/images/projects/healthcare/eda-distributions.png', alt: 'EDA Feature Distributions' }
            ],
            pdf: 'assets/pdfs/projects/healthcare-diabetes-prediction.pdf'
        },
        attrition: {
            title: 'Employee Attrition Prediction Using Machine Learning',
            subtitle: 'HR Analytics & Workforce Planning',
            course: 'DS-660 Business Analytics',
            overview: 'Developed a predictive analytics solution using the IBM HR Analytics Employee Attrition dataset (1,470 employee records) to identify employees at risk of leaving the organization, enabling proactive retention strategies and reducing turnover costs through advanced machine learning techniques.',
            challenge: 'Organizations face significant costs from employee turnover, including recruitment expenses, lost productivity, and knowledge drain. The challenge was to analyze a comprehensive HR dataset with 35 features to accurately predict which employees are most likely to leave, enabling targeted retention efforts.',
            solution: 'Created a machine learning model using multiple algorithms including Random Forest, Logistic Regression, and Decision Trees. Performed extensive data preprocessing with label encoding for categorical variables, comprehensive EDA with visualizations, and model comparison to identify the best-performing approach.',
            technologies: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'Logistic Regression', 'Decision Trees', 'Label Encoding', 'Matplotlib', 'Seaborn', 'Data Visualization'],
            keyFeatures: [
                'Analysis of IBM HR dataset with 1,470 employee records and 35 features',
                'Comprehensive data preprocessing with label encoding for categorical variables',
                'Exploratory Data Analysis (EDA) with visualization of attrition patterns',
                'Multiple machine learning algorithm comparison and evaluation',
                'Feature importance analysis to identify key attrition drivers',
                'Model performance comparison using accuracy, precision, recall, and F1-score',
                'Detailed visualization of model predictions and employee attributes'
            ],
            results: [
                'Achieved 92.95% accuracy with Random Forest classifier (best performer)',
                'Logistic Regression achieved 88.44% accuracy',
                'Decision Tree achieved 82.31% accuracy',
                'Identified critical factors influencing employee attrition',
                'Created comprehensive EDA visualizations showing attrition patterns',
                'Provided actionable insights for HR retention strategies'
            ],
            impact: 'The model enables HR teams to proactively address retention issues with high accuracy, potentially saving significant recruitment and training costs while maintaining organizational knowledge. The insights help organizations focus retention efforts on high-risk employees identified through data-driven analysis.',
            visualizations: [
                'Model performance comparison chart (Random Forest: 92.95%, Logistic Regression: 88.44%, Decision Tree: 82.31%)',
                'EDA visualizations showing employee attrition patterns across departments and roles',
                'Feature correlation analysis identifying key attrition drivers',
                'Distribution plots of employee attributes (satisfaction, work-life balance, tenure)'
            ],
            images: [
                { src: 'assets/images/projects/attrition/model-performance.png', alt: 'Model Performance Comparison - 92.95% Best Accuracy' },
                { src: 'assets/images/projects/attrition/attrition-by-department.png', alt: 'Attrition Rates by Department' }
            ],
            pdf: 'assets/pdfs/projects/employee-attrition.pdf'
        },
        portfolio: {
            title: 'Portfolio Analysis – ELF Cosmetics',
            subtitle: 'Corporate Finance & Investment Analysis',
            course: 'GB-530 Corporate Finance',
            overview: 'Conducted comprehensive financial analysis and valuation of ELF Cosmetics using advanced financial modeling techniques including Discounted Cash Flow (DCF) analysis.',
            challenge: 'Investors need accurate valuation models to make informed investment decisions in the cosmetics industry, considering market trends, competitive positioning, and growth potential.',
            solution: 'Performed detailed financial analysis using DCF modeling, comparative analysis, and financial ratio evaluation to determine intrinsic value and investment recommendation.',
            technologies: ['Python', 'Excel', 'Financial Modeling', 'DCF Analysis', 'Data Analysis'],
            keyFeatures: [
                'Historical financial statement analysis',
                'Revenue and earnings growth projections',
                'Weighted Average Cost of Capital (WACC) calculation',
                'Free Cash Flow (FCF) forecasting',
                'DCF valuation with sensitivity analysis',
                'Comparative company analysis',
                'Industry trend analysis and market positioning'
            ],
            results: [
                'Complete valuation model with multiple scenarios',
                'Investment recommendation with supporting analysis',
                'Identified key value drivers and risk factors',
                'Sensitivity analysis showing valuation ranges'
            ],
            impact: 'This analysis provides investors with data-driven insights for investment decisions and demonstrates proficiency in corporate finance and valuation methodologies.',
            visualizations: [
                'DCF model flowchart illustrating valuation methodology',
                'Financial statements trend analysis (revenue, earnings, cash flow)',
                'WACC calculation breakdown and component analysis',
                'Sensitivity analysis tables showing valuation ranges under different scenarios',
                'Comparative company analysis charts positioning ELF in the cosmetics industry'
            ],
            images: [
                { src: 'assets/images/projects/portfolio/revenue-trend.png', alt: 'ELF Revenue Growth Trend' },
                { src: 'assets/images/projects/portfolio/dcf-valuation.png', alt: 'DCF Valuation Analysis' }
            ]
        },
        zomato: {
            title: 'Zomato Delivery Route Optimization & ETA Prediction',
            subtitle: 'Operations Research & Marketing Analytics',
            course: 'DS-680 Marketing Analytics and Operation Research',
            overview: 'Developed an advanced optimization model analyzing 45,584 delivery orders to predict accurate delivery times and optimize routes. This comprehensive solution leverages machine learning to account for traffic conditions, weather patterns, and order complexity to improve operational efficiency and customer satisfaction.',
            challenge: 'Food delivery platforms face challenges in optimizing delivery routes to minimize time and costs while providing accurate ETAs to customers. With a dataset of 45,584 orders, the challenge was to build a model that accurately predicts delivery times considering multiple dynamic factors including traffic density, weather conditions, vehicle type, and order preparation time.',
            solution: 'Built a comprehensive solution using Random Forest and multiple regression algorithms to predict delivery times with high accuracy. Performed extensive data preprocessing with label encoding, comprehensive EDA with heatmaps and boxplots, and factor analysis to understand the impact of traffic and weather on delivery performance.',
            technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest', 'Multiple Regression', 'Label Encoding', 'Matplotlib', 'Seaborn', 'Heatmaps', 'Boxplots'],
            keyFeatures: [
                'Analysis of large-scale dataset with 45,584 delivery orders',
                'Data preprocessing with label encoding for categorical variables (traffic, weather, vehicle type)',
                'Comprehensive EDA with heatmaps showing correlation patterns',
                'Boxplot analysis visualizing impact of traffic and weather conditions on delivery time',
                'Multiple machine learning model comparison (Random Forest vs Multiple Regression)',
                'Factor analysis examining distance, traffic density, weather, and order complexity',
                'Performance metrics evaluation and model optimization',
                'Visualization of delivery patterns and key factors affecting ETA'
            ],
            results: [
                'Achieved 92.95% accuracy with Random Forest model',
                'Multiple Regression achieved 81.21% accuracy for comparison',
                'Identified traffic conditions and weather as critical factors affecting delivery time',
                'Created comprehensive visualizations including heatmaps and boxplots',
                'Demonstrated significant improvement in ETA prediction accuracy',
                'Provided actionable insights for route optimization and resource allocation'
            ],
            impact: 'This solution significantly improves delivery operations with highly accurate ETA predictions, reduces operational costs through better route planning, and enhances customer experience by providing reliable delivery time estimates. The insights help delivery platforms optimize resource allocation based on traffic and weather conditions.',
            visualizations: [
                'Correlation heatmap showing relationships between delivery time, distance, traffic, and weather',
                'Boxplot analysis comparing delivery times across different traffic density levels',
                'Weather impact boxplots illustrating how conditions affect delivery performance',
                'Model accuracy comparison (Random Forest 92.95% vs Multiple Regression 81.21%)',
                'Delivery pattern visualizations identifying peak times and bottlenecks'
            ],
            images: [
                { src: 'assets/images/projects/zomato/model-accuracy.png', alt: 'Model Accuracy - Random Forest 92.95%' },
                { src: 'assets/images/projects/zomato/correlation-heatmap.png', alt: 'Feature Correlation Heatmap' },
                { src: 'assets/images/projects/zomato/traffic-impact.png', alt: 'Traffic Impact on Delivery Time' }
            ],
            pdf: 'assets/pdfs/projects/zomato-delivery-optimization.pdf'
        },
        airbnb: {
            title: 'Airbnb Sales Analysis | Power BI Dashboard',
            subtitle: 'Business Intelligence & Data Visualization',
            course: 'DS-621 Business Analytics and Power BI',
            overview: 'Created an interactive Power BI dashboard for comprehensive Airbnb sales and performance analysis, providing actionable insights for hosts and property managers.',
            challenge: 'Airbnb hosts and property managers need clear visibility into booking patterns, revenue trends, and market performance to optimize pricing and maximize occupancy.',
            solution: 'Developed an interactive Power BI dashboard with DAX measures and advanced data modeling to visualize key metrics and trends.',
            technologies: ['Power BI', 'DAX', 'Data Modeling', 'Excel', 'Data Visualization', 'Business Intelligence'],
            keyFeatures: [
                'Revenue analysis by location, property type, and time period',
                'Occupancy rate tracking and trends',
                'Pricing analysis and optimization recommendations',
                'Customer review sentiment analysis',
                'Seasonal demand patterns and forecasting',
                'Competitive benchmarking',
                'Interactive filters for custom analysis',
                'KPI scorecards for quick insights'
            ],
            results: [
                'Comprehensive dashboard with 10+ interactive visualizations',
                'Identified peak booking seasons and optimal pricing strategies',
                'Revenue trend analysis showing growth opportunities',
                'Actionable insights for hosts to improve performance'
            ],
            impact: 'This dashboard empowers Airbnb hosts with data-driven insights to optimize pricing, improve occupancy rates, and maximize revenue.',
            visualizations: [
                'Interactive Power BI dashboard with KPI scorecards for key metrics',
                'Revenue analysis charts by location, property type, and time period',
                'Occupancy rate trend lines showing seasonal patterns',
                'Pricing heatmaps comparing rates across locations and seasons',
                'Customer review sentiment analysis visualizations',
                'Competitive benchmarking charts for market positioning'
            ],
            images: [
                { src: 'assets/images/projects/airbnb/revenue-by-type.png', alt: 'Revenue Analysis by Property Type' },
                { src: 'assets/images/projects/airbnb/occupancy-trends.png', alt: 'Occupancy Rate Seasonal Trends' }
            ],
            pdf: 'assets/pdfs/projects/airbnb-sales-analysis.pdf'
        },
        research: {
            title: 'Critical Analysis of Research Bias and Methodology in Behavioral Science',
            subtitle: 'Academic Research Paper Review',
            course: 'DS-520 Probability and Statistics',
            overview: 'Conducted a comprehensive critical review of "Anthropomorphism, Anthropectomy, and the Null Hypothesis" - a seminal paper examining research bias in behavioral science. This academic analysis evaluates methodological approaches, statistical validity, and the implications of anthropomorphic bias in scientific research.',
            challenge: 'Understanding and identifying subtle forms of research bias is crucial for conducting rigorous scientific studies. The challenge was to critically analyze how anthropomorphism (attributing human characteristics to non-human subjects) and anthropectomy (removing human-like interpretations) affect research validity and null hypothesis testing in behavioral science.',
            solution: 'Performed an in-depth academic review analyzing the paper\'s methodology, statistical approaches, and arguments regarding research bias. Evaluated the implications for scientific research design and the importance of maintaining objectivity in behavioral studies.',
            technologies: ['Statistical Analysis', 'Research Methodology', 'Critical Analysis', 'Academic Writing', 'Probability Theory', 'Hypothesis Testing'],
            keyFeatures: [
                'Critical evaluation of research methodology and statistical approaches',
                'Analysis of anthropomorphic bias in behavioral science research',
                'Examination of null hypothesis testing frameworks',
                'Assessment of scientific objectivity and research design principles',
                'Evaluation of the paper\'s arguments and supporting evidence',
                'Discussion of implications for future research practices',
                'Academic literature synthesis and critical thinking application'
            ],
            results: [
                'Comprehensive critical review demonstrating analytical research skills',
                'Deep understanding of research bias and its impact on scientific validity',
                'Mastery of statistical concepts including hypothesis testing and objectivity',
                'Enhanced ability to evaluate scientific literature critically',
                'Application of probability and statistics principles to research methodology'
            ],
            impact: 'This critical review demonstrates strong analytical and research skills essential for data science, including the ability to evaluate methodologies, identify bias, and apply statistical thinking to real-world research problems. These skills are crucial for ensuring data integrity and validity in business analytics projects.',
            visualizations: [
                'Research methodology framework diagram illustrating critical analysis approach',
                'Conceptual visualization of anthropomorphism vs anthropectomy in research',
                'Hypothesis testing framework flowcharts',
                'Statistical objectivity assessment diagrams',
                'Literature synthesis and critical thinking process maps'
            ],
            images: [
                { src: 'assets/images/projects/research/research-framework.png', alt: 'Research Methodology Framework' }
            ],
            pdf: 'assets/pdfs/projects/research-paper-review.pdf'
        }
    };

    const project = projectData[projectId];

    if (project) {
        modalBody.innerHTML = `
            <h2>${project.title}</h2>
            <p class="project-subtitle" style="color: var(--accent-color); font-size: 1.1rem; margin-bottom: 0.5rem;">${project.subtitle}</p>
            <p style="color: var(--text-light); margin-bottom: 2rem;"><strong>Course:</strong> ${project.course}</p>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Overview</h3>
                <p style="color: var(--text-dark); line-height: 1.8;">${project.overview}</p>
            </div>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Challenge</h3>
                <p style="color: var(--text-dark); line-height: 1.8;">${project.challenge}</p>
            </div>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Solution</h3>
                <p style="color: var(--text-dark); line-height: 1.8;">${project.solution}</p>
            </div>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Technologies Used</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
                </div>
            </div>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Key Features</h3>
                <ul style="margin-left: 1.5rem; color: var(--text-dark); line-height: 1.8;">
                    ${project.keyFeatures.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Results</h3>
                <ul style="margin-left: 1.5rem; color: var(--text-dark); line-height: 1.8;">
                    ${project.results.map(result => `<li>${result}</li>`).join('')}
                </ul>
            </div>

            ${project.images ? `
            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;"><i class="fas fa-chart-bar" style="margin-right: 0.5rem; color: var(--accent-color);"></i>Project Visualizations</h3>
                <div class="project-modal-images" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
                    ${project.images.map(img => `
                        <div style="background: white; padding: 1rem; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                            <img src="${img.src}" alt="${img.alt}" style="width: 100%; border-radius: 8px; margin-bottom: 0.5rem;">
                            <p style="text-align: center; color: var(--text-light); font-size: 0.85rem; margin: 0;">${img.alt}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            ${project.visualizations ? `
            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;"><i class="fas fa-list-ul" style="margin-right: 0.5rem; color: var(--accent-color);"></i>Analysis Components</h3>
                <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 8px; border-left: 3px solid var(--accent-color);">
                    <ul style="margin-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                        ${project.visualizations.map(viz => `<li><i class="fas fa-chart-line" style="margin-right: 0.5rem; color: var(--accent-color); font-size: 0.9rem;"></i>${viz}</li>`).join('')}
                    </ul>
                </div>
            </div>
            ` : ''}

            <div style="margin-bottom: 1rem;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Impact</h3>
                <p style="color: var(--text-dark); line-height: 1.8;">${project.impact}</p>
            </div>

            ${project.pdf ? `
            <div style="margin-top: 2rem; padding-top: 2rem; border-top: 2px solid var(--bg-light); text-align: center;">
                <a href="${project.pdf}" target="_blank" class="btn" style="display: inline-flex; align-items: center; gap: 0.5rem; background: var(--accent-color); color: var(--secondary-color); padding: 0.8rem 2rem; border-radius: 4px; text-decoration: none; font-weight: 600; transition: all 0.3s ease;">
                    <i class="fas fa-file-pdf"></i>
                    View Full Project Report (PDF)
                </a>
                <p style="margin-top: 1rem; font-size: 0.85rem; color: var(--text-light);">
                    <i class="fas fa-info-circle"></i> Complete analysis, methodologies, and detailed results
                </p>
            </div>
            ` : ''}
        `;

        modal.style.display = 'block';
    }
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('projectModal');
    if (e.target === modal) {
        closeProjectModal();
    }
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.project-card, .timeline-item, .highlight-item, .skill-category, .education-card');
    animateElements.forEach(el => observer.observe(el));
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
