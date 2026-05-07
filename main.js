document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const progressFill = document.getElementById('progress-fill');
    const header = document.getElementById('main-header');

    let currentSlide = 0;
    let isPaused = false;
    let slideInterval;
    const intervalTime = 5000;
    let progress = 0;

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const showSlide = (n) => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        resetProgress();
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    const startSlideCycle = () => {
        slideInterval = setInterval(() => {
            if (!isPaused) {
                progress += (100 / (intervalTime / 10));
                progressFill.style.width = `${progress}%`;

                if (progress >= 100) {
                    nextSlide();
                }
            }
        }, 10);
    };

    const resetProgress = () => {
        progress = 0;
        progressFill.style.width = '0%';
    };

    nextBtn.addEventListener('click', () => {
        nextSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
    });

    pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        pauseBtn.innerHTML = isPaused ? '<i class="fa-solid fa-play"></i>' : '<i class="fa-solid fa-pause"></i>';
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

    // Search Toggle
    const searchToggle = document.getElementById('search-toggle');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');

    searchToggle.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        setTimeout(() => searchInput.focus(), 400);
    });

    searchClose.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
    });

    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.classList.remove('active');
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            alert(`검색 중: ${searchInput.value}`);
            searchOverlay.classList.remove('active');
            searchInput.value = '';
        }
    });

    // Language Switcher
    const langToggle = document.getElementById('lang-toggle');
    const langDropdown = document.getElementById('lang-dropdown');
    const langButtons = document.querySelectorAll('.lang-dropdown button');

    const translations = {
        'ko': {
            'nav-about': '학교 소개',
            'nav-departments': '학과 소개',
            'nav-portfolio': '나의 포트폴리오',
            'nav-companies': '관련 회사',
            'nav-life': '학교 생활',
            'nav-board': '게시판',
            'hero1-h1': '미래를 설계하는<br>혁신 교육의 현장',
            'hero1-p': '글로벌 리더로 도약하기 위한 최고의 환경을 제공합니다.',
            'hero2-h1': '첨단 기술과 함께<br>성장하는 창의적 인재',
            'hero2-p': '실습 위주의 교육을 통해 현장 중심의 전문가를 양성합니다.',
            'hero3-h1': '디지털 대전환 시대,<br>새로운 가치를 창출합니다',
            'hero3-p': '창의적 혁신을 통해 세상의 변화를 이끄는 인재가 되십시오.',
            'about-title': '학교 소개',
            'about-card1-h3': '교육 이념',
            'about-card1-p': '창의, 도전, 협력을 바탕으로 미래 사회의 주역이 될 인재를 육성합니다.',
            'about-card2-h3': '학교 연혁',
            'about-card2-p': '혁신적인 교육 과정을 통해 지난 20년간 수많은 전문가를 배출해왔습니다.',
            'about-card3-h3': '시설 안내',
            'about-card3-p': '최첨단 실험실, 쾌적한 도서관, 다양한 활동이 가능한 체육 시설을 갖추고 있습니다.',
            'dept-title': '학과 소개',
            'dept-card1-h3': '스마트 에너지과',
            'dept-card1-p': '친환경 에너지 발전 및 전력 시스템 전문가를 양성합니다.',
            'dept-card2-h3': 'AI 소프트웨어과',
            'dept-card2-p': '인공지능 기술과 소프트웨어 개발 역량을 키우는 학과입니다.',
            'dept-card3-h3': '디지털 디자인과',
            'dept-card3-p': '창의적인 시각적 경험을 설계하는 디자인 전문가를 육성합니다.',
            'search-placeholder': '검색어를 입력하세요...',
            'nav-sustainability': '지속가능한 교육',
            'nav-admissions': '입학 안내',
            'sust-title': '지속가능한 미래 교육 (ESG)',
            'sust-card1-h3': '친환경 캠퍼스',
            'sust-card1-p': '태양광 발전 및 에너지 절감 시스템을 통해 탄소 중립을 실천합니다.',
            'sust-card2-h3': '학생 안전 및 보건',
            'sust-card2-p': '가장 안전한 교육 환경을 제공하며 학생들의 신체적, 정신적 건강을 지원합니다.',
            'sust-card3-h3': '지역사회 동반성장',
            'sust-card3-p': '지역 사회와의 연계를 통해 산학협력 및 다양한 공헌 활동을 진행합니다.',
            'adm-title': '입학 안내 (Admissions)',
            'adm-card1-h3': '바라는 인재상',
            'adm-card1-p': '변화를 두려워하지 않고 끊임없이 도전하는 혁신가를 찾습니다.',
            'adm-card2-h3': '전형 안내',
            'adm-card2-p': '일반 전형 및 특별 전형(SW 특기자 등)의 상세 일정을 확인하세요.',
            'adm-card3-h3': '장학 및 복리후생',
            'adm-card3-p': '우수 학생 대상 전액 장학금 및 기숙사 제공 등 전폭적인 지원을 아끼지 않습니다.',
            'tour-title': '미래를 엿보다, 캠퍼스 투어',
            'tour-desc': '최첨단 시설과 교육 환경을 직접 체험해 보세요.',
            'tour-btn': '방문객 출입 / 투어 신청',
            'footer-address': '서울특별시 강남구 테헤란로 미래빌딩 123',
            'footer-menu1-title': '학교 소개',
            'footer-menu1-1': '비전 및 이념',
            'footer-menu1-2': 'ESG 경영',
            'footer-menu1-3': '전자공고안내',
            'footer-menu2-title': '입학/지원',
            'footer-menu2-1': '입학 전형',
            'footer-menu2-2': '방문 신청',
            'footer-menu2-3': '기술지원센터'
        },
        'en': {
            'nav-about': 'About Us',
            'nav-departments': 'Departments',
            'nav-portfolio': 'My Portfolio',
            'nav-companies': 'Partners',
            'nav-life': 'School Life',
            'nav-board': 'Board',
            'hero1-h1': 'Designing the Future<br>Innovative Education',
            'hero1-p': 'Providing the best environment to leap forward as a global leader.',
            'hero2-h1': 'Growing Creative Talent<br>with Advanced Technology',
            'hero2-p': 'Cultivating site-oriented experts through practice-focused education.',
            'hero3-h1': 'Digital Transformation,<br>Creating New Values',
            'hero3-p': 'Become a talent who leads change through creative innovation.',
            'about-title': 'About Future School',
            'about-card1-h3': 'Education Philosophy',
            'about-card1-p': 'Fostering talent through creativity, challenge, and collaboration.',
            'about-card2-h3': 'School History',
            'about-card2-p': 'Producing experts over 20 years through innovative curricula.',
            'about-card3-h3': 'Facility Guide',
            'about-card3-p': 'State-of-the-art labs, libraries, and diverse sports facilities.',
            'dept-title': 'Our Departments',
            'dept-card1-h3': 'Smart Energy',
            'dept-card1-p': 'Training eco-friendly energy and power system experts.',
            'dept-card2-h3': 'AI Software',
            'dept-card2-p': 'Developing core competencies in AI and software.',
            'dept-card3-h3': 'Digital Design',
            'dept-card3-p': 'Nurturing design experts for creative visual experiences.',
            'search-placeholder': 'Type your search...',
            'nav-sustainability': 'ESG Education',
            'nav-admissions': 'Admissions',
            'sust-title': 'Sustainable Future Education (ESG)',
            'sust-card1-h3': 'Eco-Friendly Campus',
            'sust-card1-p': 'Practicing carbon neutrality through solar power and energy-saving systems.',
            'sust-card2-h3': 'Student Safety & Health',
            'sust-card2-p': 'Providing the safest environment and supporting physical and mental health.',
            'sust-card3-h3': 'Community Growth',
            'sust-card3-p': 'Conducting industry-academia projects and social contributions with the community.',
            'adm-title': 'Admissions Guide',
            'adm-card1-h3': 'Ideal Candidate',
            'adm-card1-p': 'Looking for innovators who are not afraid of change and constantly challenge.',
            'adm-card2-h3': 'Application Process',
            'adm-card2-p': 'Check the detailed schedule for general and special admissions.',
            'adm-card3-h3': 'Scholarships & Welfare',
            'adm-card3-p': 'Providing full scholarships and dormitories for outstanding students.',
            'tour-title': 'Catch a Glimpse, Campus Tour',
            'tour-desc': 'Experience our state-of-the-art facilities and educational environment.',
            'tour-btn': 'Visitor / Tour Registration',
            'footer-address': '123, Mirae Bldg, Teheran-ro, Gangnam-gu, Seoul',
            'footer-menu1-title': 'About Us',
            'footer-menu1-1': 'Vision & Philosophy',
            'footer-menu1-2': 'ESG Management',
            'footer-menu1-3': 'Electronic Notice',
            'footer-menu2-title': 'Admissions/Support',
            'footer-menu2-1': 'Admissions',
            'footer-menu2-2': 'Visit Request',
            'footer-menu2-3': 'Tech Support'
        },
        'zh': {
            'nav-about': '学校介绍',
            'nav-departments': '学科介绍',
            'nav-portfolio': '我的作品集',
            'nav-companies': '合作公司',
            'nav-life': '学校生活',
            'nav-board': '布告栏',
            'hero1-h1': '规划未来<br>创新教育的现场',
            'hero1-p': '为成为全球领导者提供最佳的环境。',
            'hero2-h1': '与尖端技术共成长<br>的创意人才',
            'hero2-p': '通过以实践为中心的教育培养现场专家。',
            'hero3-h1': '数字大转型时代，<br>创造新价值',
            'hero3-p': '通过创意创新成为引领世界变化的精英。',
            'about-title': '学校介绍',
            'about-card1-h3': '教育理念',
            'about-card1-p': '培养以创意、挑战、合作为基础的未来社会支柱。',
            'about-card2-h3': '学校沿革',
            'about-card2-p': '通过创新课程，在过去20年里培养了无数专家。',
            'about-card3-h3': '设施指南',
            'about-card3-p': '配备最先进的实验室、舒适的图书馆和各类体育设施。',
            'dept-title': '学科介绍',
            'dept-card1-h3': '智能能源科',
            'dept-card1-p': '培养环保能源发电及电力系统专家。',
            'dept-card2-h3': 'AI 软件科',
            'dept-card2-p': '培养人工智能技术和软件开发能力的学科。',
            'dept-card3-h3': '数字设计科',
            'dept-card3-p': '培养设计创意视觉体验的设计专家。',
            'search-placeholder': '输入搜索内容...',
            'nav-sustainability': '可持续教育',
            'nav-admissions': '招生指南',
            'sust-title': '可持续未来教育 (ESG)',
            'sust-card1-h3': '绿色校园',
            'sust-card1-p': '通过太阳能和节能系统实现碳中和。',
            'sust-card2-h3': '学生安全与健康',
            'sust-card2-p': '提供最安全的教育环境，支持身心健康。',
            'sust-card3-h3': '社区共同成长',
            'sust-card3-p': '通过与社区的联系，开展产学合作和各种贡献活动。',
            'adm-title': '招生指南 (Admissions)',
            'adm-card1-h3': '理想人才',
            'adm-card1-p': '寻找不畏改变、不断挑战的创新者。',
            'adm-card2-h3': '选拔指南',
            'adm-card2-p': '查看普通及特殊选拔（SW特长生等）的详细日程。',
            'adm-card3-h3': '奖学金及福利',
            'adm-card3-p': '为优秀学生提供全额奖学金及宿舍等全力支持。',
            'tour-title': '预览未来，校园参观',
            'tour-desc': '亲自体验尖端设施和教育环境。',
            'tour-btn': '访客出入 / 参观申请',
            'footer-address': '首尔特别市江南区德黑兰路 未来大厦 123',
            'footer-menu1-title': '学校介绍',
            'footer-menu1-1': '愿景与理念',
            'footer-menu1-2': 'ESG 管理',
            'footer-menu1-3': '电子公告指南',
            'footer-menu2-title': '招生/支持',
            'footer-menu2-1': '招生指南',
            'footer-menu2-2': '参观申请',
            'footer-menu2-3': '技术支持中心'
        },
        'ja': {
            'nav-about': '学校紹介',
            'nav-departments': '学科紹介',
            'nav-portfolio': 'ポートフォリオ',
            'nav-companies': '関連企業',
            'nav-life': '学校生活',
            'nav-board': '掲示板',
            'hero1-h1': '未来を設計する<br>革新教育の現場',
            'hero1-p': 'グローバルリーダーになるための最高の環境を提供します。',
            'hero2-h1': '先端技術と共に<br>成長するクリエイティブな人材',
            'hero2-p': '実習中心の教育を通じて、現場重視のエキスパートを養成します。',
            'hero3-h1': 'デジタル変革時代、<br>新しい価値を創造します',
            'hero3-p': '創造的な革新を通じて、世界の変化をリードする人材になりましょう。',
            'about-title': '学校紹介',
            'about-card1-h3': '教育理念',
            'about-card1-p': '創意、挑戦、協力を基に、未来社会の主役となる人材を育成します。',
            'about-card2-h3': '学校沿革',
            'about-card2-p': '革新的なカリキュラムを通じて、過去20年間で多くの専門家を輩出してきました。',
            'about-card3-h3': '施設案内',
            'about-card3-p': '最先端の実験室、快適な図書館、多様な活動ができる体育施設を備えています。',
            'dept-title': '学科紹介',
            'dept-card1-h3': 'スマートエネルギー科',
            'dept-card1-p': '環境に優しいエネルギー発電および電力システムの専門家を養成します。',
            'dept-card2-h3': 'AIソフトウェア科',
            'dept-card2-p': '人工知能技術とソフトウェア開発能力を育てる学科です。',
            'dept-card3-h3': 'デジタルデザイン科',
            'dept-card3-p': '創造的な視覚体験を設計するデザインの専門家を育成します',
            'search-placeholder': '検索ワードを入力...',
            'nav-sustainability': '持続可能な教育',
            'nav-admissions': '入学案内',
            'sust-title': '持続可能な未来教育 (ESG)',
            'sust-card1-h3': 'エコキャンパス',
            'sust-card1-p': '太陽光発電と省エネシステムを通じてカーボンニュートラルを実践します。',
            'sust-card2-h3': '学生の安全と健康',
            'sust-card2-p': '最も安全な教育環境を提供し、心身の健康をサポートします。',
            'sust-card3-h3': '地域社会との共成長',
            'sust-card3-p': '地域社会との連携を通じて、産学協同や様々な貢献活動を行います。',
            'adm-title': '入学案内 (Admissions)',
            'adm-card1-h3': '求める人材像',
            'adm-card1-p': '変化を恐れず、絶えず挑戦するイノベーターを探しています。',
            'adm-card2-h3': '選考案内',
            'adm-card2-p': '一般選考および特別選考のスケジュールをご確認ください。',
            'adm-card3-h3': '奨学金と福利厚生',
            'adm-card3-p': '優秀な学生には全額奨学金や寮の提供など、全面的な支援を惜しみません。',
            'tour-title': '未来を覗く、キャンパスツアー',
            'tour-desc': '最先端の施設と教育環境を直接体験してください。',
            'tour-btn': '訪問者アクセス / ツアー申請',
            'footer-address': 'ソウル特別市江南区テヘラン路 未来ビル123',
            'footer-menu1-title': '学校紹介',
            'footer-menu1-1': 'ビジョンと理念',
            'footer-menu1-2': 'ESG経営',
            'footer-menu1-3': '電子公告案内',
            'footer-menu2-title': '入学/支援',
            'footer-menu2-1': '入学選考',
            'footer-menu2-2': '訪問申請',
            'footer-menu2-3': '技術支援センター'
        }
    };

    const setLanguage = (lang) => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
        searchInput.placeholder = translations[lang]['search-placeholder'];
        localStorage.setItem('preferred-lang', lang);
        langDropdown.classList.remove('active');
    };

    langToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('active');
    });

    document.addEventListener('click', () => {
        langDropdown.classList.remove('active');
    });

    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // Initialize Language
    const savedLang = localStorage.getItem('preferred-lang') || 'ko';
    // Small delay to ensure all elements are ready if needed, 
    // but DOMContentLoaded is already fired.
    setLanguage(savedLang);

    startSlideCycle();
});
