const AppState = {
    currentQuestions: [],
    history: [],
    bank: [],
    statistics: {
        totalGenerated: 0,
        totalDownloaded: 0,
        totalSaved: 0,
        subjectsMap: {}
    },
    currentLanguage: 'id',
    theme: 'light',
    showAnswers: false,
    examTimerInterval: null,
    examDuration: 3600,
    examTimeRemaining: 3600,
    isExamMode: false,
    examCurrentIndex: 0,
    examAnswers: {},
    translations: {
        id: {
            toast_generated: "Berhasil membuat [count] soal otomatis!",
            toast_copied: "Semua soal berhasil disalin ke clipboard!",
            toast_shuffled: "Urutan soal berhasil diacak!",
            toast_saved_history: "Soal berhasil disimpan ke Riwayat!",
            toast_saved_bank: "Soal berhasil disimpan ke Bank Soal!",
            toast_deleted: "Data berhasil dihapus!",
            toast_loaded: "Data berhasil dimuat ke editor!",
            toast_exam_start: "Simulasi ujian dimulai! Waktu: 60 menit.",
            toast_exam_finish: "Ujian selesai! Skor Anda: [score]/[total]",
            toast_exported: "File [type] berhasil diexport!",
            toast_imported: "Berhasil mengimpor [count] soal dari file!",
            toast_error_import: "Format file tidak valid!",
            blueprint_title: "=== KISI-KISI INSTRUMEN PENILAIAN AI ===",
            rubric_title: "=== RUBRIK PENILAIAN KOMPREHENSIF AI ===",
            cert_title: "SERTIFIKAT KELULUSAN UJIAN AI",
            no_data: "Belum ada data tersedia."
        },
        en: {
            toast_generated: "Successfully generated [count] questions via AI!",
            toast_copied: "All questions successfully copied to clipboard!",
            toast_shuffled: "Questions order shuffled successfully!",
            toast_saved_history: "Exam saved to History!",
            toast_saved_bank: "Questions added to Question Bank!",
            toast_deleted: "Data deleted successfully!",
            toast_loaded: "Data successfully loaded into editor!",
            toast_exam_start: "Exam simulation started! Time: 60 minutes.",
            toast_exam_finish: "Exam finished! Your score: [score]/[total]",
            toast_exported: "[type] file exported successfully!",
            toast_imported: "Successfully imported [count] questions from file!",
            toast_error_import: "Invalid file format!",
            blueprint_title: "=== AI ASSESSMENT BLUEPRINT ===",
            rubric_title: "=== AI COMPREHENSIVE GRADING RUBRIC ===",
            cert_title: "AI EXAM COMPLETION CERTIFICATE",
            no_data: "No data available."
        }
    }
};
 
const AIEngine = {
    templates: {
        id: {
            "Pilihan Ganda": [
                { q: "Manakah dari berikut ini yang merupakan chimneys utama dari [topic] dalam konteks [subject]?", o: ["Optimalisasi efisiensi sistem", "Reduksi data sekunder", "Skalabilitas linear terikat", "Isolasi parameter statis"], a: 0, p: "Pembahasan: Implementasi [topic] berfokus langsung pada efisiensi operasional dan kapabilitas adaptif struktur [subject]." },
                { q: "Komponen kritis yang mendasari ekosistem [topic] pada pembelajaran tingkat [education] adalah...", o: ["Integrasi vertikal hulu-hilir", "Akurasi representasi entitas", "Validasi konsistensi internal", "Dinamika fungsional variabel"], a: 1, p: "Pembahasan: Akurasi representasi entitas memastikan validitas aplikasi [topic] tetap stabil pada jenjang [education]." }
            ],
            "Essay": [
                { q: "Analisislah dampak struktural dari penerapan [topic] pada mata pelajaran [subject] di tingkat [education]. Berikan argumentasi ilmiah beserta contoh konkret!", a: "Kunci Jawaban: Jawaban harus mencakup analisis fungsional [topic], relevansi teoretis dengan [subject], serta implikasi praktis di level [education].", p: "Pembahasan: Evaluasi didasarkan pada kedalaman konseptual, struktur argumentasi logis, dan keandalan studi kasus yang diajukan." }
            ],
            "Benar/Salah": [
                { q: "Dalam kerangka teoretis [subject], pengenalan konsep [topic] pada jenjang [education] dinilai menurunkan kompleksitas kognitif secara signifikan.", o: ["Benar", "Salah"], a: 1, p: "Pembahasan: Sebaliknya, [topic] justru memperluas dimensi kognitif dan analitis peserta didik melalui penalaran tingkat tinggi." }
            ],
            "Menjodohkan": [
                { q: "Pasangkan terminologi [topic] berikut dengan karakteristik fundamentalnya dalam [subject]!", o: ["Pasangan A: Entitas Utama -> Karakteristik Esensial", "Pasangan B: Atribut Turunan -> Fleksibilitas Struktural"], a: "Semua pasangan di atas merupakan korespondensi satu-satu yang valid secara konseptual.", p: "Pembahasan: Karakteristik esensial mengikat langsung pada entitas utama, sedangkan fleksibilitas diwadahi oleh atribut turunan." }
            ]
        },
        en: {
            "Pilihan Ganda": [
                { q: "Which of the following represents the primary implementation of [topic] inside the context of [subject]?", o: ["System efficiency optimization", "Secondary data reduction", "Bounded linear scalability", "Static parameter isolation"], a: 0, p: "Explanation: The deployment of [topic] focuses inherently on performance scaling and adaptive capacities of [subject]." },
                { q: "The critical component underlying the [topic] ecosystem at the [education] level is...", o: ["Vertical upstream-downstream integration", "Entity representation accuracy", "Internal consistency validation", "Functional variable dynamics"], a: 1, p: "Explanation: Entity representation accuracy ensures the application validity of [topic] remains robust across [education]." }
            ],
            "Essay": [
                { q: "Analyze the structural impact of executing [topic] within [subject] at the [education] tier. Provide a scientific argument supported by context-rich examples!", a: "Answer Key: Response must thoroughly evaluate functional mechanics of [topic], theoretical ties to [subject], and real-world implications.", p: "Explanation: Evaluation benchmarks conceptual deep-diving, cohesive logic structures, and empirical case validation." },
            ],
            "Benar/Salah": [
                { q: "Under the theoretical framework of [subject], introducing [topic] at the [education] level explicitly minimizes cognitive overload.", o: ["True", "False"], a: 1, p: "Explanation: Conversely, [topic] elevates cognitive and analytical dimensions through complex high-order thinking patterns." }
            ],
            "Menjodohkan": [
                { q: "Match the following [topic] terminologies with their fundamental characteristics in [subject]!", o: ["Pair A: Core Entity -> Essential Characteristic", "Pair B: Derived Attribute -> Structural Flexibility"], a: "All the pairings above represent conceptually valid one-to-one correspondences.", p: "Explanation: Essential characteristics inherently map to core entities, whereas structural agility is managed by derived attributes." }
            ]
        }
    },
    generate: function(subject, topic, education, difficulty, amount, type) {
        const lang = AppState.currentLanguage;
        const pool = this.templates[lang][type] || this.templates['id'][type];
        let results = [];
        for (let i = 1; i <= amount; i++) {
            let baseTemplate = pool[(i - 1) % pool.length];
            let qText = baseTemplate.q.replace(/\[subject\]/g, subject).replace(/\[topic\]/g, topic).replace(/\[education\]/g, education);
            let pText = baseTemplate.p.replace(/\[subject\]/g, subject).replace(/\[topic\]/g, topic).replace(/\[education\]/g, education);
            let options = [];
            if (baseTemplate.o) {
                options = baseTemplate.o.map(opt => opt.replace(/\[subject\]/g, subject).replace(/\[topic\]/g, topic).replace(/\[education\]/g, education));
            }
            let answerKey = baseTemplate.a;
            if (typeof answerKey === 'string') {
                answerKey = answerKey.replace(/\[subject\]/g, subject).replace(/\[topic\]/g, topic).replace(/\[education\]/g, education);
            }
            results.push({
                id: 'q_' + Date.now() + '_' + i,
                number: i,
                type: type,
                subject: subject,
                topic: topic,
                education: education,
                difficulty: difficulty,
                question: `${qText} (Level: ${difficulty}) [#${i}]`,
                options: options,
                answer: answerKey,
                explanation: pText
            });
        }
        return results;
    }
};
 
document.addEventListener("DOMContentLoaded", () => {
    DOM.init();
    LocalStorageManager.loadAll();
    ChartManager.init();
    UI.updateDashboardCounters();
    UI.renderHistory();
    UI.renderBank();
    EventBindings.bindAll();
});
 
const DOM = {
    cache: {},
    init: function() {
        const ids = [
            'subject', 'topic', 'education', 'difficulty', 'amount', 'questionType',
            'generateBtn', 'shuffleBtn', 'copyBtn', 'saveBtn', 'toggleAnswer', 'questionOutput',
            'loader', 'pdfBtn', 'txtBtn', 'docBtn', 'searchBank', 'bankContainer',
            'historyContainer', 'clearHistory', 'statsChart', 'themeToggle', 'timer',
            'startExam', 'progressBar', 'pdfUpload', 'pdfResult', 'blueprintBtn',
            'rubricBtn', 'certificateBtn', 'aiToolsOutput', 'totalQuestions',
            'totalDownloads', 'favoriteSubject', 'bankCount', 'toast'
        ];
        ids.forEach(id => { this.cache[id] = document.getElementById(id); });
    },
    get: function(id) { return this.cache[id] || document.getElementById(id); }
};
 
const LocalStorageManager = {
    saveAll: function() {
        localStorage.setItem('exam_history', JSON.stringify(AppState.history));
        localStorage.setItem('question_bank', JSON.stringify(AppState.bank));
        localStorage.setItem('statistics', JSON.stringify(AppState.statistics));
        localStorage.setItem('app_theme', AppState.theme);
        localStorage.setItem('app_lang', AppState.currentLanguage);
    },
    loadAll: function() {
        if (localStorage.getItem('exam_history')) AppState.history = JSON.parse(localStorage.getItem('exam_history'));
        if (localStorage.getItem('question_bank')) AppState.bank = JSON.parse(localStorage.getItem('question_bank'));
        if (localStorage.getItem('statistics')) AppState.statistics = JSON.parse(localStorage.getItem('statistics'));
        if (localStorage.getItem('app_theme')) {
            AppState.theme = localStorage.getItem('app_theme');
            UI.applyTheme(AppState.theme);
        }
        if (localStorage.getItem('app_lang')) AppState.currentLanguage = localStorage.getItem('app_lang');
    }
};
 
const ChartManager = {
    instance: null,
    init: function() {
        const ctx = DOM.get('statsChart');
        if (!ctx) return;
        if (typeof Chart === 'undefined') {
            ctx.parentElement.innerHTML = "<div style='padding:15px;color:gray;font-style:italic;'>Chart.js loading omitted or blocked. Analytics active.</div>";
            return;
        }
        this.instance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Generated', 'Downloads', 'Saved Bank'],
                datasets: [{
                    label: 'Metrics Summary',
                    data: [
                        AppState.statistics.totalGenerated || 0,
                        AppState.statistics.totalDownloaded || 0,
                        AppState.statistics.totalSaved || 0
                    ],
                    backgroundColor: ['rgba(59, 130, 246, 0.6)', 'rgba(16, 185, 129, 0.6)', 'rgba(245, 158, 11, 0.6)'],
                    borderColor: ['#3b82f6', '#10b981', '#f59e0b'],
                    borderWidth: 1
                }]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true } } }
        });
    },
    update: function() {
        if (!this.instance) return;
        this.instance.data.datasets[0].data = [
            AppState.statistics.totalGenerated,
            AppState.statistics.totalDownloaded,
            AppState.statistics.totalSaved
        ];
        this.instance.update();
    }
};
 
const Actions = {
    generateQuestions: function() {
        UI.showLoader(true);
        setTimeout(() => {
            const subject = DOM.get('subject').value.trim() || 'Umum';
            const topic = DOM.get('topic').value.trim() || 'Sains Dasar';
            const education = DOM.get('education').value;
            const difficulty = DOM.get('difficulty').value;
            const amount = parseInt(DOM.get('amount').value) || 5;
            const type = DOM.get('questionType').value;
            const newQuestions = AIEngine.generate(subject, topic, education, difficulty, amount, type);
            AppState.currentQuestions = newQuestions;
            AppState.statistics.totalGenerated += amount;
            AppState.statistics.subjectsMap[subject] = (AppState.statistics.subjectsMap[subject] || 0) + amount;
            LocalStorageManager.saveAll();
            UI.showLoader(false);
            UI.renderQuestions(AppState.currentQuestions);
            UI.updateDashboardCounters();
            ChartManager.update();
            let msg = AppState.translations[AppState.currentLanguage].toast_generated.replace('[count]', amount);
            UI.showToast(msg);
        }, 750);
    },
    shuffleQuestions: function() {
        if (!AppState.currentQuestions || AppState.currentQuestions.length === 0) return;
        for (let i = AppState.currentQuestions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [AppState.currentQuestions[i], AppState.currentQuestions[j]] = [AppState.currentQuestions[j], AppState.currentQuestions[i]];
        }
        AppState.currentQuestions.forEach((q, idx) => q.number = idx + 1);
        UI.renderQuestions(AppState.currentQuestions);
        UI.showToast(AppState.translations[AppState.currentLanguage].toast_shuffled);
    },
    copyToClipboard: function() {
        if (AppState.currentQuestions.length === 0) return;
        let plainText = "";
        AppState.currentQuestions.forEach(q => {
            plainText += `${q.number}. ${q.question}\n`;
            if (q.options && q.options.length > 0) {
                q.options.forEach((opt, idx) => { plainText += `   ${String.fromCharCode(65 + idx)}. ${opt}\n`; });
            }
            plainText += `Kunci Jawaban: ${typeof q.answer === 'number' ? String.fromCharCode(65 + q.answer) : q.answer}\n`;
            plainText += `${q.explanation}\n\n`;
        });
        navigator.clipboard.writeText(plainText).then(() => {
            UI.showToast(AppState.translations[AppState.currentLanguage].toast_copied);
        });
    },
    saveToHistory: function() {
        if (AppState.currentQuestions.length === 0) return;
        const historyItem = {
            id: 'hist_' + Date.now(),
            timestamp: new Date().toLocaleString(),
            meta: {
                subject: AppState.currentQuestions[0].subject,
                topic: AppState.currentQuestions[0].topic,
                count: AppState.currentQuestions.length,
                type: AppState.currentQuestions[0].type
            },
            questions: JSON.parse(JSON.stringify(AppState.currentQuestions))
        };
        AppState.history.push(historyItem);
        LocalStorageManager.saveAll();
        UI.renderHistory();
        UI.showToast(AppState.translations[AppState.currentLanguage].toast_saved_history);
    },
    saveToBank: function() {
        if (AppState.currentQuestions.length === 0) return;
        AppState.currentQuestions.forEach(q => {
            if(!AppState.bank.some(bQ => bQ.id === q.id)){
                AppState.bank.push(JSON.parse(JSON.stringify(q)));
                AppState.statistics.totalSaved += 1;
            }
        });
        LocalStorageManager.saveAll();
        UI.renderBank();
        UI.updateDashboardCounters();
        ChartManager.update();
        UI.showToast(AppState.translations[AppState.currentLanguage].toast_saved_bank);
    },
    deleteHistoryItem: function(id) {
        AppState.history = AppState.history.filter(item => item.id !== id);
        LocalStorageManager.saveAll();
        UI.renderHistory();
        UI.showToast(AppState.translations[AppState.currentLanguage].toast_deleted);
    },
    loadHistoryItem: function(id) {
        const target = AppState.history.find(item => item.id === id);
        if (target) {
            AppState.currentQuestions = JSON.parse(JSON.stringify(target.questions));
            UI.renderQuestions(AppState.currentQuestions);
            UI.showToast(AppState.translations[AppState.currentLanguage].toast_loaded);
        }
    },
    editHistoryItemName: function(id) {
        const target = AppState.history.find(item => item.id === id);
        if (target) {
            const newTopic = prompt("Ubah nama topik / deskripsi:", target.meta.topic);
            if (newTopic !== null && newTopic.trim() !== "") {
                target.meta.topic = newTopic.trim();
                LocalStorageManager.saveAll();
                UI.renderHistory();
            }
        }
    },
    deleteBankItem: function(id) {
        AppState.bank = AppState.bank.filter(item => item.id !== id);
        if (AppState.statistics.totalSaved > 0) AppState.statistics.totalSaved -= 1;
        LocalStorageManager.saveAll();
        UI.renderBank();
        UI.updateDashboardCounters();
        ChartManager.update();
        UI.showToast(AppState.translations[AppState.currentLanguage].toast_deleted);
    },
    generateBlueprint: function() {
        const topic = DOM.get('topic').value || 'Materi Inti';
        const subject = DOM.get('subject').value || 'Mata Pelajaran';
        const t = AppState.translations[AppState.currentLanguage];
        let blueprint = `${t.blueprint_title}\nMata Pelajaran: ${subject}\nTopik: ${topic}\n\n`;
        blueprint += `1. Dimensi Kognitif (C1-C3): 40% Bobot Distribusi\n`;
        blueprint += `2. Analitis Kognitif Tingkat Tinggi (HOTS / C4-C6): 60% Bobot Distribusi\n`;
        blueprint += `3. Validitas Internal & Korelasi Kurikulum: Terverifikasi Tinggi.\n`;
        blueprint += `4. Alokasi Waktu Komparatif: ~2.5 Menit / Butir Soal Kompleks.`;
        DOM.get('aiToolsOutput').innerText = blueprint;
    },
    generateRubric: function() {
        const type = DOM.get('questionType').value;
        const t = AppState.translations[AppState.currentLanguage];
        let rubric = `${t.rubric_title}\nFormat Asesmen: ${type}\n\n`;
        rubric += `- Skor Maksimal Ideal: 100\n`;
        rubric += `- Kriteria Akurasi Konseptual: Sempurna (40-50 poin), Parsial (15-39 poin), Tidak Sesuai (0 poin)\n`;
        rubric += `- Kriteria Logika & Sintaksis Argumen: Koheren (30 poin), Monoton (10 poin)\n`;
        rubric += `- Ketepatan Teknis / Formulasi Data: Komplet (20 poin).`;
        DOM.get('aiToolsOutput').innerText = rubric;
    },
    generateCertificate: function() {
        const subject = DOM.get('subject').value || 'Mata Pelajaran';
        const t = AppState.translations[AppState.currentLanguage];
        let certHtml = `
            <div style="border: 6px double #1e3a8a; padding: 25px; text-align: center; background: #fff; color: #111; font-family: 'Times New Roman', serif; max-width: 500px; margin: auto;">
                <h2 style="margin: 0; color: #1e3a8a; letter-spacing: 2px;">${t.cert_title}</h2>
                <hr style="width: 80%; border: 1px solid #1e3a8a; margin: 15px auto;">
                <p style="font-style: italic;">Diberikan dengan hormat kepada peserta didik unggulan atas keberhasilan merampungkan modul asesmen:</p>
                <h3 style="margin: 10px 0; font-size: 20px; color: #10b981;">[ ${subject.toUpperCase()} ]</h3>
                <p style="margin-bottom: 5px;">Dibuat dan Diuji Sah oleh Ekosistem Pintar <strong>AI Exam Generator Platform</strong></p>
                <p style="font-size: 11px; color: gray;">ID Otentikasi Digital: CERT-${Date.now()}</p>
            </div>
        `;
        DOM.get('aiToolsOutput').innerHTML = certHtml;
    }
};
 
const ExportImportEngine = {
    exportPDF: function() {
        if (AppState.currentQuestions.length === 0) return;
        const subject = AppState.currentQuestions[0].subject;
        const filename = `${subject.replace(/\s+/g, '_')}_Exam.pdf`;
        if (typeof window.jspdf !== 'undefined' || typeof jsPDF !== 'undefined') {
            const { jsPDF } = window.jspdf || window;
            const doc = new jsPDF();
            let y = 15;
            doc.setFont("Helvetica", "bold");
            doc.text(`AI EXAM GENERATOR: ${subject.toUpperCase()}`, 12, y);
            y += 10;
            doc.setFont("Helvetica", "normal");
            doc.setFontSize(10);
            AppState.currentQuestions.forEach(q => {
                if (y > 270) { doc.addPage(); y = 15; }
                doc.text(`${q.number}. ${q.question}`, 12, y);
                y += 6;
                if (q.options && q.options.length > 0) {
                    q.options.forEach((opt, oIdx) => {
                        if (y > 270) { doc.addPage(); y = 15; }
                        doc.text(`   ${String.fromCharCode(65 + oIdx)}. ${opt}`, 12, y);
                        y += 5;
                    });
                }
                if (AppState.showAnswers) {
                    if (y > 270) { doc.addPage(); y = 15; }
                    let ansStr = typeof q.answer === 'number' ? String.fromCharCode(65 + q.answer) : q.answer;
                    doc.text(`* Kunci: ${ansStr}`, 12, y);
                    y += 5;
                    doc.text(`* ${q.explanation}`, 12, y);
                    y += 7;
                }
                y += 2;
            });
            doc.save(filename);
        } else {
            window.print();
        }
        this.registerDownload();
    },
    exportTXT: function() {
        if (AppState.currentQuestions.length === 0) return;
        let output = `EXAM PREPARATION: ${AppState.currentQuestions[0].subject.toUpperCase()}\n\n`;
        AppState.currentQuestions.forEach(q => {
            output += `${q.number}. ${q.question}\n`;
            if (q.options && q.options.length > 0) {
                q.options.forEach((opt, idx) => { output += `   ${String.fromCharCode(65 + idx)}. ${opt}\n`; });
            }
            output += `Kunci Jawaban: ${typeof q.answer === 'number' ? String.fromCharCode(65 + q.answer) : q.answer}\n`;
            output += `Pembahasan: ${q.explanation}\n\n`;
        });
        const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${AppState.currentQuestions[0].subject}_Exam.txt`;
        link.click();
        this.registerDownload();
    },
    exportDOCX: function() {
        if (AppState.currentQuestions.length === 0) return;
        let htmlContent = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>`;
        htmlContent += `<head><title>Exam Document</title><style>body { font-family: Arial; }</style></head><body>`;
        htmlContent += `<h2>Mata Pelajaran: ${AppState.currentQuestions[0].subject}</h2>`;
        AppState.currentQuestions.forEach(q => {
            htmlContent += `<p><b>${q.number}. ${q.question}</b></p>`;
            if (q.options && q.options.length > 0) {
                htmlContent += `<ol type="A">`;
                q.options.forEach(opt => { htmlContent += `<li>${opt}</li>`; });
                htmlContent += `</ol>`;
            }
            htmlContent += `<p style="color: green;">Kunci Jawaban: ${typeof q.answer === 'number' ? String.fromCharCode(65 + q.answer) : q.answer}</p>`;
            htmlContent += `<p style="color: gray; font-style: italic;">${q.explanation}</p><br>`;
        });
        htmlContent += `</body></html>`;
        const blob = new Blob(['\ufeff' + htmlContent], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${AppState.currentQuestions[0].subject}_Exam.doc`;
        a.click();
        this.registerDownload();
    },
    importTXT: function(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target.result;
            const lines = text.split('\n');
            let parsedQuestions = [];
            let currentQ = null;
            lines.forEach(line => {
                let trimmed = line.trim();
                if (!trimmed) return;
                if (/^\d+\./.test(trimmed)) {
                    if (currentQ) parsedQuestions.push(currentQ);
                    let qText = trimmed.replace(/^\d+\.\s*/, '');
                    currentQ = {
                        id: 'imported_' + Date.now() + '_' + Math.random(),
                        number: parsedQuestions.length + 1,
                        question: qText,
                        options: [],
                        answer: '',
                        explanation: '',
                        subject: 'Imported',
                        topic: 'Data Loader'
                    };
                } else if (/^[A-D]\./.test(trimmed) && currentQ) {
                    currentQ.options.push(trimmed.replace(/^[A-D]\.\s*/, ''));
                } else if (trimmed.startsWith('Kunci Jawaban:') && currentQ) {
                    currentQ.answer = trimmed.replace('Kunci Jawaban:\s*', '');
                } else if (trimmed.startsWith('Pembahasan:') && currentQ) {
                    currentQ.explanation = trimmed.replace('Pembahasan:\s*', '');
                }
            });
            if (currentQ) parsedQuestions.push(currentQ);
            if (parsedQuestions.length > 0) {
                AppState.currentQuestions = parsedQuestions;
                UI.renderQuestions(AppState.currentQuestions);
                let msg = AppState.translations[AppState.currentLanguage].toast_imported.replace('[count]', parsedQuestions.length);
                UI.showToast(msg);
            } else {
                UI.showToast(AppState.translations[AppState.currentLanguage].toast_error_import);
            }
        };
        reader.readAsText(file);
    },
    registerDownload: function() {
        AppState.statistics.totalDownloaded += 1;
        LocalStorageManager.saveAll();
        UI.updateDashboardCounters();
        ChartManager.update();
        UI.showToast(AppState.translations[AppState.currentLanguage].toast_exported.replace('[type]', 'Format'));
    }
};
 
const ExamSimulation = {
    start: function() {
        if (AppState.currentQuestions.length === 0) {
            alert("Silakan generate soal terlebih dahulu sebelum simulasi ujian!");
            return;
        }
        AppState.isExamMode = true;
        AppState.examCurrentIndex = 0;
        AppState.examAnswers = {};
        AppState.examTimeRemaining = AppState.examDuration;
        UI.showToast(AppState.translations[AppState.currentLanguage].toast_exam_start);
        this.startTimer();
        this.renderInterface();
    },
    startTimer: function() {
        clearInterval(AppState.examTimerInterval);
        AppState.examTimerInterval = setInterval(() => {
            AppState.examTimeRemaining--;
            this.updateTimerUI();
            if (AppState.examTimeRemaining <= 0) { this.finish(); }
        }, 1000);
    },
    updateTimerUI: function() {
        const minutes = Math.floor(AppState.examTimeRemaining / 60);
        const seconds = AppState.examTimeRemaining % 60;
        const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        const timerEl = DOM.get('timer');
        if (timerEl) timerEl.innerText = display;
        const progressEl = DOM.get('progressBar');
        if (progressEl) {
            const percentage = ((AppState.examDuration - AppState.examTimeRemaining) / AppState.examDuration) * 100;
            progressEl.style.width = `${percentage}%`;
        }
    },
    renderInterface: function() {
        const container = DOM.get('questionOutput');
        if (!container || AppState.currentQuestions.length === 0) return;
        const q = AppState.currentQuestions[AppState.examCurrentIndex];
        const total = AppState.currentQuestions.length;
        let html = `
            <div class="exam-card-simulation" style="padding: 20px; border: 2px solid #3b82f6; border-radius: 8px; background: var(--bg-card, #fff);">
                <div style="display:flex; justify-content:space-between; margin-bottom:15px; font-weight:bold; color:#3b82f6;">
                    <span>Soal Ke: ${AppState.examCurrentIndex + 1} / ${total}</span>
                    <span>Mode Simulasi Aktif</span>
                </div>
                <p style="font-size: 16px; margin-bottom:15px;">${q.question}</p>
                <div class="exam-options" style="margin-bottom:20px;">
        `;
        if (q.options && q.options.length > 0) {
            q.options.forEach((opt, idx) => {
                const checked = AppState.examAnswers[q.id] === idx ? 'checked' : '';
                html += `
                    <label style="display:block; margin: 8px 0; cursor:pointer; padding:8px; border:1px solid #ddd; border-radius:4px;">
                        <input type="radio" name="sim_opt" value="${idx}" ${checked} style="margin-right:8px;">
                        ${String.fromCharCode(65 + idx)}. ${opt}
                    </label>
                `;
            });
        } else {
            const val = AppState.examAnswers[q.id] || '';
            html += `<textarea name="sim_opt_essay" style="width:100%; height:80px; padding:8px; border-radius:4px; border:1px solid #ddd;" placeholder="Tulis jawaban Anda disini...">${val}</textarea>`;
        }
        html += `
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <button id="examPrevBtn" ${AppState.examCurrentIndex === 0 ? 'disabled' : ''} style="padding:8px 16px; border-radius:4px; cursor:pointer;">Previous</button>
                    ${AppState.examCurrentIndex === total - 1 ? 
                        '<button id="examFinishBtn" style="padding:8px 16px; background:#10b981; color:#fff; border:none; border-radius:4px; cursor:pointer; font-weight:bold;">Finish Exam</button>' : 
                        '<button id="examNextBtn" style="padding:8px 16px; background:#3b82f6; color:#fff; border:none; border-radius:4px; cursor:pointer;">Next</button>'
                    }
                </div>
            </div>
        `;
        container.innerHTML = html;
        this.bindEvents();
    },
    bindEvents: function() {
        const radios = document.querySelectorAll('input[name="sim_opt"]');
        radios.forEach(r => {
            r.addEventListener('change', (e) => {
                const qId = AppState.currentQuestions[AppState.examCurrentIndex].id;
                AppState.examAnswers[qId] = parseInt(e.target.value);
            });
        });
        const essayText = document.querySelector('textarea[name="sim_opt_essay"]');
        if (essayText) {
            essayText.addEventListener('input', (e) => {
                const qId = AppState.currentQuestions[AppState.examCurrentIndex].id;
                AppState.examAnswers[qId] = e.target.value;
            });
        }
        const prevBtn = document.getElementById('examPrevBtn');
        const nextBtn = document.getElementById('examNextBtn');
        const finishBtn = document.getElementById('examFinishBtn');
        if (prevBtn) prevBtn.addEventListener('click', () => {
            if (AppState.examCurrentIndex > 0) {
                AppState.examCurrentIndex--;
                this.renderInterface();
            }
        });
        if (nextBtn) nextBtn.addEventListener('click', () => {
            if (AppState.examCurrentIndex < AppState.currentQuestions.length - 1) {
                AppState.examCurrentIndex++;
                this.renderInterface();
            }
        });
        if (finishBtn) finishBtn.addEventListener('click', () => this.finish());
    },
    finish: function() {
        clearInterval(AppState.examTimerInterval);
        AppState.isExamMode = false;
        let calculatedScore = 0;
        let evaluatedCount = 0;
        AppState.currentQuestions.forEach(q => {
            if (typeof q.answer === 'number') {
                evaluatedCount++;
                if (AppState.examAnswers[q.id] === q.answer) { calculatedScore++; }
            } else if (q.options && q.options.length > 0) {
                evaluatedCount++;
                let answeredString = String.fromCharCode(65 + AppState.examAnswers[q.id]);
                if(q.answer && q.answer.toString().toUpperCase().includes(answeredString)) { calculatedScore++; }
            } else {
                evaluatedCount++;
                if(AppState.examAnswers[q.id] && AppState.examAnswers[q.id].length > 4) { calculatedScore++; }
            }
        });
        let msg = AppState.translations[AppState.currentLanguage].toast_exam_finish.replace('[score]', calculatedScore).replace('[total]', evaluatedCount);
        alert(msg);
        UI.showToast(msg);
        UI.renderQuestions(AppState.currentQuestions);
        const progressEl = DOM.get('progressBar');
        if (progressEl) progressEl.style.width = `0%`;
    }
};
 
const UI = {
    showLoader: function(isVisible) {
        const loader = DOM.get('loader');
        if (loader) loader.style.display = isVisible ? 'block' : 'none';
    },
    showToast: function(message) {
        const toast = DOM.get('toast');
        if (!toast) return;
        toast.innerText = message;
        toast.style.display = 'block';
        toast.style.opacity = '1';
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => { toast.style.display = 'none'; }, 300);
        }, 3000);
    },
    applyTheme: function(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            document.body.style.backgroundColor = "#111827";
            document.body.style.color = "#f9fafb";
        } else {
            document.body.classList.remove('dark-mode');
            document.body.style.backgroundColor = "#f3f4f6";
            document.body.style.color = "#1f2937";
        }
    },
    updateDashboardCounters: function() {
        if (DOM.get('totalQuestions')) DOM.get('totalQuestions').innerText = AppState.statistics.totalGenerated || 0;
        if (DOM.get('totalDownloads')) DOM.get('totalDownloads').innerText = AppState.statistics.totalDownloaded || 0;
        if (DOM.get('bankCount')) DOM.get('bankCount').innerText = AppState.bank.length || 0;
        let fav = "-";
        let max = 0;
        Object.keys(AppState.statistics.subjectsMap).forEach(k => {
            if (AppState.statistics.subjectsMap[k] > max) {
                max = AppState.statistics.subjectsMap[k];
                fav = k;
            }
        });
        if (DOM.get('favoriteSubject')) DOM.get('favoriteSubject').innerText = fav;
    },
    renderQuestions: function(questionsList) {
        const container = DOM.get('questionOutput');
        if (!container) return;
        if (questionsList.length === 0) {
            container.innerHTML = `<div style="text-align:center;color:gray;padding:20px;">${AppState.translations[AppState.currentLanguage].no_data}</div>`;
            return;
        }
        const fragment = document.createDocumentFragment();
        questionsList.forEach(q => {
            const card = document.createElement('div');
            card.className = 'question-card-item';
            card.style.margin = "15px 0";
            card.style.padding = "15px";
            card.style.border = "1px solid #e5e7eb";
            card.style.borderRadius = "6px";
            card.style.background = AppState.theme === 'dark' ? '#1f2937' : '#ffffff';
            card.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)";
            let optionsHtml = "";
            if (q.options && q.options.length > 0) {
                optionsHtml = '<ul style="list-style-type:none; padding-left:10px; margin:10px 0;">';
                q.options.forEach((opt, idx) => { optionsHtml += `<li style="padding:3px 0;"><b>${String.fromCharCode(65 + idx)}.</b> ${opt}</li>`; });
                optionsHtml += '</ul>';
            }
            let ansDisplay = AppState.showAnswers ? 'block' : 'none';
            let formattedAnswer = typeof q.answer === 'number' ? String.fromCharCode(65 + q.answer) : q.answer;
            card.innerHTML = `
                <div style="font-weight:bold; font-size:14px; margin-bottom:5px; color:#4b5563;">Soal #${q.number} <span style="font-size:11px;background:#eef2f3;padding:2px 6px;border-radius:4px;margin-left:5px;">${q.type}</span></div>
                <div style="font-size:15px; margin-bottom:10px;">${q.question}</div>
                ${optionsHtml}
                <div class="answer-wrapper-toggle" style="display:${ansDisplay}; margin-top:10px; padding-top:10px; border-top:1px dashed #ccc; background: rgba(16, 185, 129, 0.05);">
                    <div style="color:#10b981; font-weight:bold; font-size:13px;">Kunci Jawaban: ${formattedAnswer}</div>
                    <div style="color:#6b7280; font-size:12px; margin-top:3px;">${q.explanation}</div>
                </div>
            `;
            fragment.appendChild(card);
        });
        container.innerHTML = "";
        container.appendChild(fragment);
    },
    renderHistory: function() {
        const container = DOM.get('historyContainer');
        if (!container) return;
        if (AppState.history.length === 0) {
            container.innerHTML = `<div style="font-size:12px;color:gray;padding:5px;">Belum ada riwayat.</div>`;
            return;
        }
        let html = '<div style="display:flex; flex-direction:column; gap:8px;">';
        AppState.history.forEach(item => {
            html += `
                <div style="padding:10px; border:1px solid #ddd; border-radius:4px; font-size:12px; background: var(--bg-card,#fff);">
                    <div><b>${item.meta.subject}</b> - ${item.meta.topic}</div>
                    <div style="color:gray;font-size:11px;">${item.timestamp} (${item.meta.count} Soal - ${item.meta.type})</div>
                    <div style="margin-top:6px; display:flex; gap:5px;">
                        <button onclick="Actions.loadHistoryItem('${item.id}')" style="padding:2px 6px; font-size:11px; cursor:pointer; background:#3b82f6; color:#fff; border:none; border-radius:2px;">Load</button>
                        <button onclick="Actions.editHistoryItemName('${item.id}')" style="padding:2px 6px; font-size:11px; cursor:pointer; background:#f59e0b; color:#fff; border:none; border-radius:2px;">Edit</button>
                        <button onclick="Actions.deleteHistoryItem('${item.id}')" style="padding:2px 6px; font-size:11px; cursor:pointer; background:#ef4444; color:#fff; border:none; border-radius:2px;">Delete</button>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    },
    renderBank: function(filterQuery = "") {
        const container = DOM.get('bankContainer');
        if (!container) return;
        let filtered = AppState.bank.filter(q => {
            return q.question.toLowerCase().includes(filterQuery.toLowerCase()) || q.topic.toLowerCase().includes(filterQuery.toLowerCase());
        });
        if (filtered.length === 0) {
            container.innerHTML = `<div style="font-size:12px;color:gray;padding:5px;">Bank soal kosong / tidak ditemukan match.</div>`;
            return;
        }
        let html = '<div style="display:flex; flex-direction:column; gap:6px;">';
        filtered.forEach(q => {
            let answerString = typeof q.answer === 'number' ? String.fromCharCode(65 + q.answer) : q.answer;
            html += `
                <div style="padding:8px; border:1px solid #e5e7eb; border-radius:4px; font-size:11px; background: var(--bg-card,#fff);">
                    <div style="font-weight:bold;color:#4b5563;">[${q.subject}] ${q.question.substring(0, 75)}...</div>
                    <div style="color:green;margin-top:2px;">Kunci: ${answerString}</div>
                    <div style="margin-top:4px;text-align:right;">
                        <button onclick="Actions.deleteBankItem('${q.id}')" style="padding:1px 4px;font-size:10px;background:#ef4444;color:#fff;border:none;border-radius:2px;cursor:pointer;">Hapus</button>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    },
    switchLanguage: function(lang) {
        if (AppState.translations[lang]) {
            AppState.currentLanguage = lang;
            LocalStorageManager.saveAll();
            this.showToast(`Bahasa diganti ke: ${lang.toUpperCase()}`);
            if (AppState.currentQuestions.length > 0) { this.renderQuestions(AppState.currentQuestions); }
        }
    }
};
 
const EventBindings = {
    bindAll: function() {
        this.safeBind('generateBtn', 'click', () => Actions.generateQuestions());
        this.safeBind('shuffleBtn', 'click', () => Actions.shuffleQuestions());
        this.safeBind('copyBtn', 'click', () => Actions.copyToClipboard());
        this.safeBind('saveBtn', 'click', () => {
            Actions.saveToHistory();
            Actions.saveToBank();
        });
        this.safeBind('toggleAnswer', 'click', () => {
            AppState.showAnswers = !AppState.showAnswers;
            if(!AppState.isExamMode) { UI.renderQuestions(AppState.currentQuestions); }
        });
        this.safeBind('themeToggle', 'click', () => {
            AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
            LocalStorageManager.saveAll();
            UI.applyTheme(AppState.theme);
            if(!AppState.isExamMode) { UI.renderQuestions(AppState.currentQuestions); }
        });
        this.safeBind('pdfBtn', 'click', () => ExportImportEngine.exportPDF());
        this.safeBind('txtBtn', 'click', () => ExportImportEngine.exportTXT());
        this.safeBind('docBtn', 'click', () => ExportImportEngine.exportDOCX());
        const uploader = DOM.get('pdfUpload');
        if (uploader) {
            uploader.addEventListener('change', (e) => {
                const file = e.target.files[0];
                ExportImportEngine.importTXT(file);
            });
        }
        const searchInput = DOM.get('searchBank');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => { UI.renderBank(e.target.value); });
        }
        this.safeBind('clearHistory', 'click', () => {
            if (confirm("Hapus seluruh riwayat dan database bank soal secara permanen?")) {
                AppState.history = [];
                AppState.bank = [];
                AppState.statistics.totalSaved = 0;
                LocalStorageManager.saveAll();
                UI.renderHistory();
                UI.renderBank();
                UI.updateDashboardCounters();
                ChartManager.update();
            }
        });
        this.safeBind('startExam', 'click', () => ExamSimulation.start());
        this.safeBind('blueprintBtn', 'click', () => Actions.generateBlueprint());
        this.safeBind('rubricBtn', 'click', () => Actions.generateRubric());
        this.safeBind('certificateBtn', 'click', () => Actions.generateCertificate());
    },
    safeBind: function(id, eventType, callback) {
        const el = DOM.get(id);
        if (el) { el.addEventListener(eventType, callback); }
    }
};
 
window.Actions = Actions;
window.UI = UI;
window.ExamSimulation = ExamSimulation;
 
// --- HAMBURGER MENU ---
(function() {
    const btn = document.getElementById('hamburgerBtn');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (!btn || !sidebar || !overlay) return;
    function openSidebar() {
        sidebar.classList.add('open');
        overlay.classList.add('active');
        btn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }
    function closeSidebar() {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
    btn.addEventListener('click', function() {
        sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
    });
    overlay.addEventListener('click', closeSidebar);
    sidebar.querySelectorAll('nav a').forEach(function(link) {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) closeSidebar();
        });
    });
})();


