const $ = id => document.getElementById(id);

// Theme
const setTheme = theme => {
    document.body.className = theme + '-theme';
    $('theme-toggle').innerHTML = `<i class="fas fa-${theme === 'light' ? 'sun' : 'moon'}"></i>`;
    try { localStorage.setItem('theme', theme); } catch (e) {}
};
$('theme-toggle').onclick = () =>
    setTheme(document.body.classList.contains('dark-theme') ? 'light' : 'dark');
try { setTheme(localStorage.getItem('theme') || 'dark'); } catch (e) {}

// Skills
// Skills
const dev = name => `devicon-${name}`;
const fa = name => `fas fa-${name}`;
const skills = {
    'AI & Data Science': [[dev('python-plain'),'Python'], [dev('numpy-original'),'NumPy'], [dev('pandas-original'),'Pandas'], [dev('scikitlearn-plain'),'Scikit-learn'], [dev('tensorflow-original'),'TensorFlow'], [dev('pytorch-original'),'PyTorch']],
    'Backend': [[dev('fastapi-plain'),'FastAPI'], [fa('plug'),'REST APIs'], [fa('link'),'API Integration'], [dev('mysql-original'),'SQL']],
    'Deployment & MLOps': [[dev('docker-plain'),'Docker'], [fa('gears'),'GitHub Actions'], [fa('chart-line'),'MLflow'], [fa('code-branch'),'DVC']],
    'Generative AI': [[fa('brain'),'LLMs'], [fa('face-smile'),'Hugging Face'], [fa('gem'),'Gemini'], [fa('microchip'),'Ollama']],
    'RAG & AI Agents': [[fa('link'),'LangChain'], [fa('diagram-project'),'LangGraph'], [fa('database'),'Qdrant'], [fa('magnifying-glass'),'FAISS'], [fa('vector-square'),'Sentence Transformers']],
    'Programming & Tools': [[dev('cplusplus-plain'),'C++'], [dev('javascript-plain'),'JavaScript'], [dev('git-plain'),'Git']]
};
$('skill-grid').innerHTML = Object.entries(skills).map(([name, list]) => `
    <div class="card"><h3>${name}</h3><div class="icons">
    ${list.map(([icon, label]) => `<span><i class="${icon}"></i>${label}</span>`).join('')}
    </div></div>`).join('');
// Projects
const gh = 'https://github.com/AyatKhaled2004/';
const img = id => `https://images.unsplash.com/photo-${id}?w=500`;
const projects = [
    { title: 'Therapisto', icon: 'brain', desc: 'RAG assistant for mental health education, grounded in PubMed Central research. Educational only, not a substitute for professional care.', tech: 'LangGraph, Qdrant, Gemini, Ollama, Tavily', link: gh + 'Therapisto' },
    { title: 'Hair & Skin Care Assistant (In Progress)', icon: 'robot', desc: 'Conversational agent built on product data from Shopify feeds. Semantic search and tool calling in development.', tech: 'LangChain, FAISS, Sentence Transformers, Llama', link: gh + 'hybrid-rag-agent-memory' },
    { title: 'Bangalore House Price Predictor', icon: 'house', desc: 'End-to-end ML app with a REST API, web interface, experiment tracking and CI/CD.', tech: 'Scikit-learn, FastAPI, Streamlit, MLflow, DVC, Docker', link: gh + 'MLOPS_Practical_Implementation' },
    { title: 'AI Text Summarizer', icon: 'file-lines', desc: 'Web app that turns long text into concise summaries.', tech: 'T5, PyTorch, Hugging Face, Gradio', link: gh + 'Speech_Summarization_system' },    { title: 'Bank Fraud Detection', image: img('1563986768609-322da13575f3'), desc: 'Detects fraudulent transactions using PCA and voting classifiers.', tech: 'Scikit-learn, Gradio', link: gh + 'Fraud-Detection-With-Gradio-UI' },
    { title: 'NLP Reviews Analysis', image: img('1555066931-4365d14bab8c'), desc: 'Sentiment analysis of customer reviews.', tech: 'NLP', link: gh + 'ML-with-NLP-use-case' },
    { title: 'Book Recommendation', image: img('1507842217343-583bb7270b66'), desc: 'Recommends books based on user preferences.', tech: 'Machine Learning', link: gh + 'Book_Recommended_System' }
];
$('project-grid').innerHTML = projects.map(p => `
    <div class="card">
        ${p.image ? `<img class="cover" src="${p.image}" alt="">` : `<div class="cover"><i class="fas fa-${p.icon}"></i></div>`}
        <h3>${p.title}</h3><p>${p.desc}</p><span class="tag">${p.tech}</span>
        ${p.link ? `<a class="btn" href="${p.link}" target="_blank">Repository</a>` : ''}
    </div>`).join('');

// Certificates: [title, organization, Google Drive file id]
// const certificates = [
    ['Data Science Specialist', 'GDG On Campus x ITI', '05/2026', '1tfDuYZLVuL0Nr9_Wbaz6ejZaoz9TOx5b'],
    ['Technical Instructor', 'IEEE Zagazig University', '20/4/2025', '1nLs-9-byafwQXOdz9x8Pds0WqHs3xNZO'],
    ['Mobile App Engineer', 'NTI Scholarship', '27/3/2025', '1uP_On6OAS6OMGElu810NtdQ5BeGM2y9O'],
    ['1st Place - Flutter', 'Ramadan Competition', '1/3/2025', '1SYVnR-HiB0Od6-yAl6mCiyG9dg7r0qxY'],
    ['Full Stack Web Development Using PHP', 'ITI', '2025'],
    ['1st Place - Web Dev', 'University Challenge', '19/5/2022', '1ksUICZyuW6DotnFjG3k5cue3ve3oyc80'],
    ['HCIA-AI V4.0 Course', 'Huawei ICT Academy'],
    ['Data Science & AI', 'Mansoura Robotics Club'],
    ['Cloud Computing', 'GDG On-Campus Zagazig'],
    ['Web Development Diploma', 'Creativa Innovation Hub'],
    ['Fundamentals of Web Application Development', 'MCIT']
;
const art = [
    // Therapisto: chat bubble with a heart
    '<path d="M55 18h90v52H95l-22 16V70H55z"/><path d="M100 60C70 42 85 24 100 37c15-13 30 5 0 23z"/>',
    // Hair & skin care: dropper bottle and leaf
    '<path d="M70 38h36v50H70zM78 38V26h20v12M82 26V14h12v12M70 56h36M70 72h36"/><path d="M122 82c-2-30 15-42 34-40 2 25-12 40-34 40l22-26"/>',
    // House price: house and rising chart
    '<path d="M35 52l35-30 35 30M45 46v40h50V46M62 86V64h16v22"/><path d="M118 86V68M136 86V54M154 86V38M115 48l40-30M140 18h15v15"/>',
    // Summarizer: long page to short page
    '<path d="M35 14h50v72H35zM45 28h30M45 40h30M45 52h30M45 64h30M45 76h20M94 50h22M108 42l9 8-9 8M125 28h42v44h-42zM134 42h24M134 56h16"/>',
    // Fraud detection: card and shield
    '<path d="M30 26h100v60H30zM30 42h100M42 68h30"/><path d="M142 30l26 9v18c0 18-12 28-26 33-14-5-26-15-26-33V39zM131 59l8 8 15-16"/>',
    // Reviews: smiling and unhappy faces
    '<circle cx="65" cy="50" r="30"/><circle cx="135" cy="50" r="30"/><path d="M54 40h2M74 40h2M50 58q15 16 30 0M124 40h2M144 40h2M120 68q15-16 30 0"/>',
    // Books
    '<path d="M50 20h22v66H50zM76 32h20v54H76zM106 30l21-6 17 61-21 6zM35 90h135M50 34h22M76 46h20"/>'
];

document.querySelectorAll('#project-grid .card').forEach((card, i) => {
    const cover = document.createElement('div');
    cover.className = 'cover';
    cover.innerHTML = `<svg viewBox="0 0 200 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${art[i]}</svg>`;
    card.querySelector('.cover').replaceWith(cover);
});
