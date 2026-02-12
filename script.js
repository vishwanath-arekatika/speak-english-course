/**
 * Speak - 30 Day Course Logic (Pure Vanilla JS)
 */

const COURSE_DATA = [
    {
        id: 1,
        title: "Sounds & Confidence",
        subtitle: "Open your mouth and speak",
        goal: "Open your mouth and speak without fear.",
        rule: "Speak aloud. Mistakes are progress.",
        sections: [
            { title: "Mouth Warm-up", items: ["aa – ee – ii – oo – uu", "ba – da – ga – ka – ma", "pa – ta – ka – la – sa"] },
            { title: "Alphabet Practice", items: ["Say A to Z aloud (slowly and clearly)", "Repeat difficult letters (V, W, R) 3 times"] },
            { title: "Power Sentences", items: ["I am learning English.", "I can speak English.", "I will improve my English.", "It is okay to make mistakes."] },
            { title: "Self-Introduction", items: ["My name is ___.", "I am from ___.", "I am learning English because ___.", "I feel a little nervous, but I am okay."] }
        ]
    },
    {
        id: 2,
        title: "Daily Routine",
        subtitle: "Narrate your simple life",
        goal: "Speak in full sentences about your day.",
        rule: "Speak aloud. Slowly is good.",
        sections: [
            { title: "Key Pattern", items: ["I + verb + rest", "I wake up at ___", "I brush my teeth", "I eat breakfast", "I go to work", "I study", "I sleep"] },
            { title: "Full Sentences", items: ["I wake up at 7:00 in the morning.", "I brush my teeth and take a bath.", "I eat breakfast at 8:30.", "I go to work at 9:00."] }
        ]
    },
    {
        id: 3,
        title: "Present Actions (NOW)",
        subtitle: "What are you doing now?",
        goal: "Use 'I am + verb-ing' smoothly.",
        rule: "Speak aloud. Don't rush.",
        sections: [
            { title: "Main Pattern", items: ["I am studying", "I am learning English", "I am practicing speaking", "I am listening carefully"] },
            { title: "Look Around & Speak", items: ["I am sitting on a chair.", "I am holding my phone.", "I am listening to instructions.", "I am feeling a little nervous, but okay."] }
        ]
    },
    {
        id: 4,
        title: "Likes & Dislikes",
        subtitle: "Expressing opinions",
        goal: "Speak easily using 'I like' / 'I don't like'.",
        rule: "Simple sentences only. Speak aloud.",
        sections: [
            { title: "Core Patterns", items: ["I like ___", "I love ___", "I don't like ___", "I hate ___"] },
            { title: "Add Reasons", items: ["I like English because it is useful.", "I like music because it relaxes me.", "I don't like noise because it disturbs me."] }
        ]
    },
    {
        id: 5,
        title: "Why & Because",
        subtitle: "Answering with reason",
        goal: "Answer why-questions without freezing.",
        rule: "Short answers are OK. Speak aloud.",
        sections: [
            { title: "Magic Formula", items: ["I am / I like / I do ___ because ___", "I am learning English because it's useful.", "I practice every day because I want to improve."] },
            { title: "Quick Response Drill", items: ["Why English? -> Because it is useful.", "Why practice? -> Because I want to improve.", "Why today? -> Because today is important."] }
        ]
    },
    {
        id: 6,
        title: "Past (Yesterday)",
        subtitle: "Talking about the past",
        goal: "Speak about yesterday confidently.",
        rule: "Use simple past words. Speak aloud.",
        sections: [
            { title: "Easy Past Words", items: ["Yesterday", "Last night", "In the morning", "studied", "watched", "ate", "slept", "went"] },
            { title: "Simple Past Sentences", items: ["Yesterday, I studied English.", "Yesterday, I watched TV.", "I ate breakfast in the morning.", "I slept early last night."] }
        ]
    },
    {
        id: 7,
        title: "Future (Tomorrow)",
        subtitle: "Talking about plans",
        goal: "Use 'I will...' confidently.",
        rule: "Keep it simple. Speak aloud.",
        sections: [
            { title: "Main Pattern", items: ["I will + verb", "I will study", "I will practice English", "I will improve", "I will not give up"] },
            { title: "Tomorrow Sentences", items: ["Tomorrow, I will study English.", "Tomorrow, I will practice speaking.", "I will wake up early tomorrow.", "I will do my best."] }
        ]
    },
    {
        id: 8,
        title: "Filler Words (No Pauses)",
        subtitle: "Reduce silence",
        goal: "Keep speaking without silence.",
        rule: "Silence is the enemy. Use fillers.",
        sections: [
            { title: "Filler Practice", items: ["Well...", "Actually...", "Let me think...", "You know...", "I mean..."] },
            { title: "Use in Sentences", items: ["Well, I am learning English.", "Actually, I practice every day.", "Let me think, I woke up early.", "You know, English is important."] }
        ]
    },
    {
        id: 9,
        title: "Mini Conversations",
        subtitle: "Real question-answer flow",
        goal: "Speak in question-answer flow.",
        rule: "Answer immediately. Simple English is perfect.",
        sections: [
            { title: "Common Q&A", items: ["Q: How are you? A: I am fine. I am practicing English.", "Q: What are you doing now? A: I am practicing speaking English.", "Q: Where are you from? A: I am from ___."] },
            { title: "Add Natural Flow", items: ["Q: How are you? A: Well, I am fine.", "Q: Why English? A: Let me think, English is useful."] }
        ]
    },
    {
        id: 10,
        title: "2-Minute Continuous",
        subtitle: "Speak without stopping",
        goal: "Speak for 2 minutes without stopping.",
        rule: "Do not stop. Use fillers if stuck.",
        sections: [
            { title: "Structure", items: ["1. My name is ___", "2. I am from ___", "3. I am learning English because ___", "4. My daily routine", "5. My future plan"] },
            { title: "Confidence Check", items: ["I spoke English for 2 minutes.", "I am improving every day.", "I will continue practicing."] }
        ]
    },
    {
        id: 11,
        title: "Describing Yourself",
        subtitle: "Confidence Builder",
        goal: "Speak clearly about who you are.",
        rule: "Simple English. Speak aloud.",
        sections: [
            { title: "Useful Patterns", items: ["I am a student / graduate", "I am interested in ___", "I am good at ___", "I am improving my English"] },
            { title: "Self-Description", items: ["I am a ___ (student/fresher).", "I am from ___.", "I am interested in learning new things.", "I am practicing every day."] }
        ]
    },
    {
        id: 12,
        title: "Family & People",
        subtitle: "Describe those around you",
        goal: "Talk about family and people around you.",
        rule: "Don't worry about tense perfection.",
        sections: [
            { title: "Family Vocabulary", items: ["father", "mother", "brother", "sister", "family", "relatives"] },
            { title: "Family Sentences", items: ["I have a small / big family.", "There are ___ members in my family.", "My father is ___.", "My family supports me."] }
        ]
    },
    {
        id: 13,
        title: "Work / Study / Career",
        subtitle: "Professional context",
        goal: "Speak clearly about study, skills, and goals.",
        rule: "Simple sentences. Speak aloud.",
        sections: [
            { title: "Key Patterns", items: ["I am studying ___", "I completed my ___", "I want to work as ___", "I am preparing for ___"] },
            { title: "Career Sentences", items: ["I am studying / I completed my degree in ___.", "I am learning skills like ___.", "I am improving my communication skills."] }
        ]
    },
    {
        id: 14,
        title: "Opinions & Thinking",
        subtitle: "Share your thoughts",
        goal: "Share opinions confidently.",
        rule: "Opinion ≠ perfect grammar.",
        sections: [
            { title: "Opinion Starters", items: ["I think ___", "In my opinion ___", "I feel that ___", "I believe ___"] },
            { title: "Opinion Sentences", items: ["I think English is important.", "In my opinion, practice is necessary.", "I believe learning daily is useful."] }
        ]
    },
    {
        id: 15,
        title: "Asking Questions",
        subtitle: "Confident Inquiry",
        goal: "Ask questions without fear.",
        rule: "Ask slowly, clearly.",
        sections: [
            { title: "Question Patterns", items: ["Can you + verb?", "Could you + verb?", "Do you + verb?", "What do you + verb?"] },
            { title: "Daily Practice", items: ["Can you explain this?", "Can you help me with English?", "Do you practice every day?", "What do you do in the morning?"] }
        ]
    },
    {
        id: 16,
        title: "Giving Reasons",
        subtitle: "Explain why and how",
        goal: "Explain why and how logically.",
        rule: "Simple explanation is perfect.",
        sections: [
            { title: "Reason Connectors", items: ["because", "that's why", "so", "due to"] },
            { title: "Reason Sentences", items: ["I practice English because I want to improve.", "English is important, that's why I learn it.", "I study daily, so I feel confident."] }
        ]
    },
    {
        id: 17,
        title: "Storytelling (Simple)",
        subtitle: "Narrate events in order",
        goal: "Tell a simple story in order.",
        rule: "Order is more important than grammar.",
        sections: [
            { title: "Story Words", items: ["First", "Then", "After that", "Finally"] },
            { title: "Guided Story", items: ["First, I woke up early.", "Then, I studied English.", "After that, I went to work.", "Finally, I slept."] }
        ]
    },
    {
        id: 18,
        title: "Situational English",
        subtitle: "Real life scenarios",
        goal: "Speak in daily situations.",
        rule: "Speak naturally, not perfectly.",
        sections: [
            { title: "Common Situations", items: ["At a shop", "At college / office", "On a phone call", "With a friend"] },
            { title: "Shop & Phone", items: ["I want this.", "How much is this?", "Hello, this is ___.", "I will call you later."] }
        ]
    },
    {
        id: 19,
        title: "Emotions & Feelings",
        subtitle: "Expressing your state",
        goal: "Express how you feel.",
        rule: "Be honest. Simple words are enough.",
        sections: [
            { title: "Feeling Words", items: ["happy", "sad", "nervous", "confident", "tired", "excited"] },
            { title: "Feeling Sentences", items: ["I feel happy today.", "I feel nervous when I speak English.", "I feel confident after practice.", "I feel tired but motivated."] }
        ]
    },
    {
        id: 20,
        title: "Goals & Ambition",
        subtitle: "Longer speaking practice",
        goal: "Talk about goals in life.",
        rule: "Don't stop. Use fillers.",
        sections: [
            { title: "Goal Phrases", items: ["My goal is to ___", "I want to become ___", "I am working towards ___", "In the future, I want to ___"] },
            { title: "Goal Sentences", items: ["My goal is to improve my English.", "I want to become confident in speaking.", "I am working towards my career goals."] }
        ]
    },
    {
        id: 21,
        title: "Thinking in English",
        subtitle: "No Translation Mode",
        goal: "Stop translating from your mother tongue.",
        rule: "Don't translate. Describe.",
        sections: [
            { title: "Think -> Speak", items: ["Look around and say aloud:", "I see a table.", "I am sitting on a chair.", "The room is quiet."] },
            { title: "Daily Actions Talk", items: ["I am opening my laptop.", "I am reading English.", "I am typing now."] }
        ]
    },
    {
        id: 22,
        title: "Handling Mistakes",
        subtitle: "Confident recovery",
        goal: "Speak even when you make mistakes.",
        rule: "Never stop mid-sentence.",
        sections: [
            { title: "Recovery Phrases", items: ["Sorry, let me try again.", "I mean...", "What I want to say is...", "Let me explain."] },
            { title: "Mistake Practice", items: ["Intentionally say it wrong -> correct yourself.", "I am go to college -> I mean, I am going to college."] }
        ]
    },
    {
        id: 23,
        title: "Flow Training",
        subtitle: "Speaking without pauses",
        goal: "Reduce 'uh... um...' and silence.",
        rule: "Keep sound coming — even fillers are okay.",
        sections: [
            { title: "Natural Fillers", items: ["well...", "actually...", "you know...", "let me think..."] },
            { title: "30-Second Non-Stop", items: ["Set a timer. Speak on:", "My morning", "My studies", "My favorite food"] }
        ]
    },
    {
        id: 24,
        title: "Natural Conversations",
        subtitle: "Back-and-Forth flow",
        goal: "Hold a real conversation.",
        rule: "Listen -> respond -> ask back.",
        sections: [
            { title: "Response Patterns", items: ["That sounds good.", "I understand.", "I agree.", "I think so too."] },
            { title: "Conversation Loop", items: ["Friend: What are you doing? -> You: I'm learning English. What about you?", "Friend: Do you like it? -> You: Yes, it helps me. What do you think?"] }
        ]
    },
    {
        id: 25,
        title: "Giving Long Answers",
        subtitle: "Depth Practice",
        goal: "Answer beyond one line.",
        rule: "3 parts -> answer, reason, example.",
        sections: [
            { title: "Expander Phrases", items: ["First of all...", "The main reason is...", "For example...", "That's why..."] },
            { title: "Expanded Answers", items: ["Q: Why learn English? -> A: English is important. The main reason is career growth. For example, interviews are in English. That's why I practice."] }
        ]
    },
    {
        id: 26,
        title: "Disagreeing Politely",
        subtitle: "Expressing different opinions",
        goal: "Share different opinions politely.",
        rule: "Respectful tone always.",
        sections: [
            { title: "Polite Starters", items: ["I understand your point, but...", "I see it differently.", "In my experience...", "I partly agree, however..."] },
            { title: "Opinion Practice", items: ["I understand your point, but I think practice is more important.", "I partly agree, however consistency matters more."] }
        ]
    },
    {
        id: 27,
        title: "Professional Speaking",
        subtitle: "Interview & Formal context",
        goal: "Speak confidently in formal situations.",
        rule: "Clear, calm, structured.",
        sections: [
            { title: "Professional Starters", items: ["Thank you for the opportunity.", "I would like to introduce myself.", "In my experience...", "I am comfortable with..."] },
            { title: "Interview Answers", items: ["Q: Tell me about yourself. -> A: Thank you. I am a ___ graduate. I am learning English to improve my skills."] }
        ]
    },
    {
        id: 28,
        title: "Unexpected Questions",
        subtitle: "Handling the unknown",
        goal: "Answer without panic.",
        rule: "Buy time -> answer calmly.",
        sections: [
            { title: "Time-Buying Phrases", items: ["That's an interesting question.", "Let me think for a moment.", "From my point of view...", "As far as I understand..."] },
            { title: "Surprise Q&A", items: ["Q: Why should we hire you? -> A: That's an interesting question. I believe my consistency and attitude make me suitable."] }
        ]
    },
    {
        id: 29,
        title: "Real Fluency Test",
        subtitle: "Independent Speaking",
        goal: "Speak naturally, freely, and confidently.",
        rule: "No notes. No stopping.",
        sections: [
            { title: "Warm-up", items: ["I can speak English.", "I don't need perfect grammar.", "I express my ideas clearly."] },
            { title: "5-Minute Free Talk", items: ["My life journey", "My career goals", "How I improved my English", "A challenge I overcame"] }
        ]
    },
    {
        id: 30,
        title: "Fluent Speaker Finish",
        subtitle: "Lifelong Habit",
        goal: "Lock confidence + create lifelong habit.",
        rule: "English is now a daily tool, not a subject.",
        sections: [
            { title: "3-Minute Power Talk", items: ["My English journey and future.", "Before vs now.", "What helped most.", "Future plan."] },
            { title: "Daily Habit Plan", items: ["10 min speaking", "10 min listening", "5 min reading", "5 min thinking in English"] },
            { title: "Graduation Moment", items: ["I completed 30 days of English speaking practice.", "I earned this.", "I speak with confidence."] }
        ]
    }
];

class SpeakApp {
    constructor() {
        this.currentView = localStorage.getItem('speak_last_view') || 'home';
        this.currentDayId = parseInt(localStorage.getItem('speak_current_day')) || 1;
        this.completedDays = JSON.parse(localStorage.getItem('speak_completed') || '[]');
        this.isDark = localStorage.getItem('speak_theme') === 'dark';

        this.elements = {
            main: document.getElementById('main-content'),
            sidebar: document.getElementById('sidebar-content'),
            fab: document.getElementById('sidebar-fab')
        };

        this.init();
    }

    init() {
        this.updateTheme();
        this.renderSidebar();
        this.setView(this.currentView);
    }

    toggleTheme() {
        this.isDark = !this.isDark;
        localStorage.setItem('speak_theme', this.isDark ? 'dark' : 'light');
        this.updateTheme();
    }

    updateTheme() {
        document.body.classList.toggle('dark-theme', this.isDark);
        const icon = document.querySelector('.theme-toggle i');
        if (icon) icon.className = this.isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    toggleSidebar(show) {
        document.getElementById('course-sidebar').classList.toggle('active', show);
    }

    setView(view) {
        this.currentView = view;
        localStorage.setItem('speak_last_view', view);
        
        document.querySelectorAll('.nav-btn, .top-nav nav button').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view || btn.id === `nav-${view}`);
        });

        this.elements.fab.classList.toggle('visible', view === 'course');
        this.render();
        window.scrollTo(0, 0);
    }

    renderSidebar() {
        this.elements.sidebar.innerHTML = COURSE_DATA.map(day => {
            const isCompleted = this.completedDays.includes(day.id);
            const isActive = this.currentDayId === day.id;
            return `
                <button class="sidebar-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" 
                        onclick="app.selectDay(${day.id})">
                    <div class="day-badge">${isCompleted ? '<i class="fa-solid fa-check"></i>' : day.id}</div>
                    <span>Day ${day.id}: ${day.title}</span>
                </button>
            `;
        }).join('');
    }

    selectDay(id) {
        this.currentDayId = id;
        localStorage.setItem('speak_current_day', id);
        this.toggleSidebar(false);
        this.renderSidebar();
        this.setView('course');
    }

    toggleCompletion(id) {
        if (this.completedDays.includes(id)) {
            this.completedDays = this.completedDays.filter(d => d !== id);
        } else {
            this.completedDays.push(id);
        }
        localStorage.setItem('speak_completed', JSON.stringify(this.completedDays));
        this.renderSidebar();
        this.render();
    }

    render() {
        switch (this.currentView) {
            case 'home': this.elements.main.innerHTML = this.getHomeHTML(); break;
            case 'course': this.elements.main.innerHTML = this.getCourseHTML(); break;
            case 'progress': this.elements.main.innerHTML = this.getProgressHTML(); break;
        }
    }

    getHomeHTML() {
        return `
            <div class="hero">
                <h1>Unlock Your <span style="color:var(--brand-pink)">Voice</span></h1>
                <p>The 30-day course designed to turn English knowledge into speaking fluency through pattern-based drills.</p>
                <button class="btn-primary" onclick="app.setView('course')">Start Learning</button>
            </div>
            <div class="stats-grid">
                <div class="stat-card">
                    <i class="fa-solid fa-brain" style="color:var(--brand-purple); font-size:1.5rem; margin-bottom:1rem"></i>
                    <div class="stat-val">Pattern</div>
                    <div class="stat-label">Acquisition Method</div>
                </div>
                <div class="stat-card">
                    <i class="fa-solid fa-bolt" style="color:var(--brand-blue); font-size:1.5rem; margin-bottom:1rem"></i>
                    <div class="stat-val">30 Days</div>
                    <div class="stat-label">Full Roadmap</div>
                </div>
            </div>
        `;
    }

    getCourseHTML() {
        const day = COURSE_DATA.find(d => d.id === this.currentDayId);
        const isDone = this.completedDays.includes(day.id);
        return `
            <div class="lesson-card">
                <div class="lesson-meta">
                    <span class="lesson-tag">Day ${day.id} of 30</span>
                    <h2>${day.title}</h2>
                    <p style="color:var(--text-muted)">${day.subtitle}</p>
                </div>
                <div class="stats-grid">
                    <div class="stat-card" style="text-align:left; border-left:4px solid var(--brand-blue)">
                        <div class="stat-label">Goal</div>
                        <p style="font-weight:600; font-size:0.9rem">${day.goal}</p>
                    </div>
                    <div class="stat-card" style="text-align:left; border-left:4px solid var(--brand-pink)">
                        <div class="stat-label">Rule</div>
                        <p style="font-weight:600; font-size:0.9rem">${day.rule}</p>
                    </div>
                </div>
                <div style="margin-top:2rem">
                    ${day.sections.map(sec => `
                        <div class="section-block">
                            <h3><i class="fa-solid fa-play"></i> ${sec.title}</h3>
                            <ul class="content-list">
                                ${sec.items.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
                <button class="btn-complete ${isDone ? 'done' : ''}" onclick="app.toggleCompletion(${day.id})">
                    ${isDone ? '<i class="fa-solid fa-check-double"></i> Finished!' : 'Mark Completed'}
                </button>
            </div>
        `;
    }

    getProgressHTML() {
        const count = this.completedDays.length;
        const perc = Math.round((count / COURSE_DATA.length) * 100);
        return `
            <div class="lesson-card">
                <h2>Total Progress</h2>
                <div class="prog-container"><div class="prog-fill" style="width:${perc}%"></div></div>
                <div style="display:flex; justify-content:space-between; font-weight:800">
                    <span>${perc}% Mastery</span>
                    <span>${count}/30 Days</span>
                </div>
            </div>
            <div class="desktop-index-grid">
                ${COURSE_DATA.map(d => `
                    <div class="index-box ${this.completedDays.includes(d.id) ? 'completed' : ''}" onclick="app.selectDay(${d.id})">
                        ${d.id}
                    </div>
                `).join('')}
            </div>
        `;
    }
}

const app = new SpeakApp();
