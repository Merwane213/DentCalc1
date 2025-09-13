document.addEventListener('DOMContentLoaded', function() {
    // تعريف البيانات الخاصة بالمواد لكل فصل
    const trimestreData = {
        trimestre1: {
            modules: [
                { name: "Anatomie", formula: "EMD×2+TP/3", coefficient: 4, fields: ["EMD", "TP"] },
                { name: "Cytologie", formula: "EMD+TD/2", coefficient: 4, fields: ["EMD", "TD"] },
                { name: "Chimie", formula: "EMD×2+TP/3", coefficient: 3, fields: ["EMD", "TP"] },
                { name: "Biomath", formula: "EMD+TD/2", coefficient: 3, fields: ["EMD", "TD"] },
                { name: "Biochimie", formula: "EMD+TD/2", coefficient: 3, fields: ["EMD", "TD"] },
                { name: "Biophysique", formula: "EMD×2+TP/3", coefficient: 3, fields: ["EMD", "TP"] },
                { name: "Physique", formula: "EMD+TD/2", coefficient: 2, fields: ["EMD", "TD"] },
                { name: "Génétique", formula: "EMD+TD/2", coefficient: 2, fields: ["EMD", "TD"] },
                { name: "Français", formula: "EMD×2+TD/3", coefficient: 1, fields: ["EMD", "TD"] },
                { name: "English", formula: "EMD×2+TD/3", coefficient: 1, fields: ["EMD", "TD"] }
            ],
            totalCoefficient: 26
        },
        trimestre2: {
            modules: [
                { name: "Physiologie", formula: "EMD+TD/2", coefficient: 2, fields: ["EMD", "TD"] },
                { name: "Anatomie", formula: "EMD×2+TP/3", coefficient: 4, fields: ["EMD", "TP"] },
                { name: "Histologie", formula: "EMD+TD/2", coefficient: 4, fields: ["EMD", "TD"] },
                { name: "Chimie", formula: "EMD×2+TP/3", coefficient: 3, fields: ["EMD", "TP"] },
                { name: "Biomath", formula: "EMD+TD/2", coefficient: 3, fields: ["EMD", "TD"] },
                { name: "Biochimie", formula: "EMD+TD/2", coefficient: 3, fields: ["EMD", "TD"] },
                { name: "Biophysique", formula: "EMD×2+TP/3", coefficient: 3, fields: ["EMD", "TP"] },
                { name: "Physique", formula: "EMD+TD/2", coefficient: 2, fields: ["EMD", "TD"] },
                { name: "Génétique", formula: "EMD+TD/2", coefficient: 2, fields: ["EMD", "TD"] },
                { name: "Français", formula: "EMD×2+TD/3", coefficient: 1, fields: ["EMD", "TD"] },
                { name: "English", formula: "EMD×2+TD/3", coefficient: 1, fields: ["EMD", "TD"] }
            ],
            totalCoefficient: 28
        },
        trimestre3: {
            modules: [
                { name: "Physiologie", formula: "EMD+TD/2", coefficient: 2, fields: ["EMD", "TD"] },
                { name: "Anatomie", formula: "EMD×2+TP/3", coefficient: 4, fields: ["EMD", "TP"] },
                { name: "Embryologie", formula: "EMD+TD/2", coefficient: 4, fields: ["EMD", "TD"] },
                { name: "Chimie", formula: "EMD×2+TP/3", coefficient: 3, fields: ["EMD", "TP"] },
                { name: "Biomath", formula: "EMD+TD/2", coefficient: 3, fields: ["EMD", "TD"] },
                { name: "Biochimie", formula: "EMD+TD/2", coefficient: 3, fields: ["EMD", "TD"] },
                { name: "Biophysique", formula: "EMD×2+TP/3", coefficient: 3, fields: ["EMD", "TP"] },
                { name: "Français", formula: "EMD×2+TD/3", coefficient: 1, fields: ["EMD", "TD"] },
                { name: "English", formula: "EMD×2+TD/3", coefficient: 1, fields: ["EMD", "TD"] }
            ],
            totalCoefficient: 24
        }
    };

    // إنشاء وحدات لكل فصل
    function createModules() {
        for (const trimestre in trimestreData) {
            const modulesGrid = document.querySelector(`#${trimestre} .modules-grid`);
            trimestreData[trimestre].modules.forEach((module, index) => {
                const moduleCard = document.createElement('div');
                moduleCard.className = 'module-card';
                moduleCard.style.animationDelay = `${index * 0.1}s`;
                
                moduleCard.innerHTML = `
                    <div class="module-header">
                        <span class="module-name">${module.name}</span>
                        <span class="module-coefficient">Coefficient: ${module.coefficient}</span>
                    </div>
                    <div class="module-formula">Formule: ${module.formula}</div>
                    ${module.fields.map(field => `
                        <div class="input-group">
                            <label for="${trimestre}-${module.name.toLowerCase()}-${field.toLowerCase()}">Note ${field}:</label>
                            <input type="number" min="0" max="20" step="0.01" 
                                id="${trimestre}-${module.name.toLowerCase()}-${field.toLowerCase()}" 
                                class="note-input" 
                                data-module="${module.name}" 
                                data-trimestre="${trimestre}">
                        </div>
                    `).join('')}
                    <div class="module-moyenne">Moyenne: <span class="module-average">0.00</span></div>
                `;
                
                modulesGrid.appendChild(moduleCard);
            });
        }
    }

    // حساب متوسط الوحدة بناءً على الصيغة
    function calculateModuleAverage(module, inputs) {
        let emd, td, tp;
        
        // الحصول على القيم من المدخلات
        inputs.forEach(input => {
            const value = parseFloat(input.value) || 0;
            if (input.id.includes('emd')) emd = value;
            if (input.id.includes('td')) td = value;
            if (input.id.includes('tp')) tp = value;
        });
        
        // حساب المتوسط بناءً على الصيغة
        switch(module.formula) {
            case "EMD×2+TP/3":
                return ((emd * 2) + tp) / 3;
            case "EMD+TD/2":
                return (emd + td) / 2;
            case "EMD×2+TD/3":
                return ((emd * 2) + td) / 3;
            default:
                return 0;
        }
    }

    // حساب متوسط الفصل
    function calculateTrimestreAverage(trimestre) {
        let total = 0;
        let coefficientTotal = 0;
        
        trimestreData[trimestre].modules.forEach(module => {
            const inputs = document.querySelectorAll(`input[data-trimestre="${trimestre}"][data-module="${module.name}"]`);
            const average = calculateModuleAverage(module, inputs);
            
            if (!isNaN(average)) {
                total += average * module.coefficient;
                coefficientTotal += module.coefficient;
                
                // تحديث متوسط الوحدة المعروض
                const averageElement = document.querySelector(`input[data-trimestre="${trimestre}"][data-module="${module.name}"]`)
                    .closest('.module-card')
                    .querySelector('.module-average');
                averageElement.textContent = average.toFixed(2);
            }
        });
        
        return coefficientTotal > 0 ? total / coefficientTotal : 0;
    }

    // تحديث جميع المتوسطات
    function updateAllAverages() {
        // حساب وتحديث متوسط كل فصل
        const moyenne1 = calculateTrimestreAverage('trimestre1');
        const moyenne2 = calculateTrimestreAverage('trimestre2');
        const moyenne3 = calculateTrimestreAverage('trimestre3');
        
        document.getElementById('moyenne1').textContent = moyenne1.toFixed(2);
        document.getElementById('moyenne2').textContent = moyenne2.toFixed(2);
        document.getElementById('moyenne3').textContent = moyenne3.toFixed(2);
        
        // حساب المتوسط العام
        const moyenneGenerale = (moyenne1 + moyenne2 + moyenne3) / 3;
        document.getElementById('moyenne-generale').textContent = moyenneGenerale.toFixed(2);
    }

    // إضافة مستمعي الأحداث
    function setupEventListeners() {
        // تحديث المتوسطات عند تغيير أي مدخل
        const allInputs = document.querySelectorAll('.note-input');
        allInputs.forEach(input => {
            input.addEventListener('input', updateAllAverages);
        });
        
        // زر الحساب
        document.getElementById('calculate-btn').addEventListener('click', updateAllAverages);
        
        // التنقل السلس
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    }

    // تهيئة التطبيق
    function init() {
        createModules();
        setupEventListeners();
    }

    // بدء التطبيق
    init();
});