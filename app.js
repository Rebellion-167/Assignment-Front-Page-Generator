/* ----------------------------------------------------
   UniSheet Assignment Front Page Generator - JS
   ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. DOM ELEMENT SELECTORS
  // ==========================================
  
  // App Shell Elements
  const bodyElement = document.body;
  const btnThemeToggle = document.getElementById('btn-theme-toggle');
  const btnDemo = document.getElementById('btn-demo');
  const btnReset = document.getElementById('btn-reset');
  const btnPrintTop = document.getElementById('btn-print-top');
  
  // Input fields (Simplified Core Fields)
  const selectPredefinedCollege = document.getElementById('select-predefined-college');
  const logoUploadWrapper = document.querySelector('.logo-upload-wrapper');
  const inputCollegeName = document.getElementById('input-college-name');
  const inputLogoFile = document.getElementById('input-logo-file');
  const logoDropzone = document.getElementById('logo-dropzone');
  const logoUploadedImg = document.getElementById('logo-uploaded-img');
  const btnRemoveLogo = document.getElementById('btn-remove-logo');
  const uploadPrompt = logoDropzone.querySelector('.upload-prompt');
  const uploadPreview = logoDropzone.querySelector('.upload-preview');
  
  const inputCourseName = document.getElementById('input-course-name');
  const inputCourseCode = document.getElementById('input-course-code');
  
  const inputStudentName = document.getElementById('input-student-name');
  const inputDeptName = document.getElementById('input-dept-name');
  const inputRollNo = document.getElementById('input-roll-no');
  const inputSection = document.getElementById('input-section');
  const inputYear = document.getElementById('input-year');
  const inputSemester = document.getElementById('input-semester');
  
  // Design Customizer controls
  const templateCards = document.querySelectorAll('.template-card');
  const selectFontPairing = document.getElementById('select-font-pairing');
  const colorPrimary = document.getElementById('color-primary');
  const colorSecondary = document.getElementById('color-secondary');
  const colorPrimaryHex = document.getElementById('color-primary-hex');
  const colorSecondaryHex = document.getElementById('color-secondary-hex');
  const presetButtons = document.querySelectorAll('.preset-btn');
  
  const toggleWatermark = document.getElementById('toggle-watermark');
  const sliderWatermarkOpacity = document.getElementById('slider-watermark-opacity');
  const watermarkOpacityValue = document.getElementById('watermark-opacity-value');
  const watermarkOpacityWrapper = document.getElementById('watermark-opacity-wrapper');
  
  const toggleSignatures = document.getElementById('toggle-signatures');
  const toggleBorder = document.getElementById('toggle-border');
  const toggleGuidelines = document.getElementById('toggle-guidelines');
  const btnSizeToggle = document.querySelectorAll('.btn-toggle');
  
  // Tab panels
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  // Live Preview Nodes (Core Fields)
  const assignmentPaper = document.getElementById('assignment-paper');
  const viewCollegeName = document.getElementById('view-college-name');
  const paperCollegeLogo = document.getElementById('paper-college-logo');
  const paperWatermarkLogo = document.getElementById('paper-watermark-logo');
  
  const viewCourseName = document.getElementById('view-course-name');
  const viewCourseCode = document.getElementById('view-course-code');
  const viewAssignmentTitle = document.getElementById('view-assignment-title');
  
  const viewStudentName = document.getElementById('view-student-name');
  const viewRollNo = document.getElementById('view-roll-no');
  const viewDeptName = document.getElementById('view-dept-name');
  const viewSection = document.getElementById('view-section');
  const viewYear = document.getElementById('view-year');
  const viewSemester = document.getElementById('view-semester');
  const paperSignaturesBlock = document.getElementById('paper-signatures-block');
  
  // Zoom Elements
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnZoomReset = document.getElementById('btn-zoom-reset');
  const zoomLevelLabel = document.getElementById('zoom-level');
  const previewPanel = document.querySelector('.preview-panel');
  const paperContainer = document.querySelector('.paper-container');

  // SVG Fallback Crest Markup
  const defaultSvgCrest = `
    <svg id="default-svg-crest" viewBox="0 0 100 100" class="crest-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" class="crest-shield" fill="none" stroke="var(--primary-color)" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="41" fill="none" stroke="var(--secondary-color)" stroke-opacity="0.5" stroke-width="1"/>
      <path d="M50 20 C65 20, 75 35, 75 50 C75 65, 60 78, 50 82 C40 78, 25 65, 25 50 C25 35, 35 20, 50 20 Z" fill="none" stroke="var(--primary-color)" stroke-width="1.5"/>
      <path d="M50 25 C60 28, 68 38, 68 50 C68 62, 58 72, 50 76 C42 72, 32 62, 32 50 C32 38, 40 28, 50 25 Z" fill="var(--secondary-color)" fill-opacity="0.15" stroke="var(--secondary-color)" stroke-width="1"/>
      <circle cx="50" cy="50" r="18" fill="var(--primary-color)"/>
      <path d="M42 45 L50 38 L58 45 L58 58 L42 58 Z" fill="white"/>
      <path d="M42 58 C45 61, 55 61, 58 58" fill="none" stroke="white" stroke-width="1.5"/>
      <text x="50" y="52" fill="white" font-family="'Inter', sans-serif" font-size="6" font-weight="bold" text-anchor="middle">HIT</text>
      <path d="M30 50 A 20 20 0 0 0 70 50" fill="none" stroke="var(--secondary-color)" stroke-width="1.5" stroke-dasharray="1 1.5"/>
    </svg>
  `;

  // Database of pre-defined institutions
  const institutionDatabase = {
    custom: {
      name: "",
      primaryColor: "#111827",
      secondaryColor: "#3b82f6",
      logoSvg: defaultSvgCrest
    },
    hit: {
      name: "Heritage Institute of Technology Kolkata",
      primaryColor: "#111827",
      secondaryColor: "#3b82f6",
      logoSvg: `<img src="heritage_logo.jpg" alt="Heritage Logo">`
    }
  };

  // ==========================================
  // 2. STATE MANAGER
  // ==========================================
  let appState = {
    zoomScale: 1.0,
    logoDataUrl: null, // Holds base64 encoded user logo
    currentTheme: 'dark',
    currentSize: 'a4',
    selectedTemplate: 'heritage',
    selectedFont: 'font-modern'
  };

  // Demo Example Data Set
  const demoData = {
    predefinedCollege: "hit",
    collegeName: "Heritage Institute of Technology Kolkata",
    courseName: "Introduction to Complex and Fourier Transform",
    courseCode: "MTH2101",
    studentName: "John Doe",
    rollNo: "12000123",
    deptName: "CSE",
    section: "A",
    year: "Second",
    semester: "III",
    primaryColor: "#111827",
    secondaryColor: "#3b82f6",
    watermarkEnabled: true,
    watermarkOpacity: 6,
    borderEnabled: true,
    signaturesEnabled: true
  };

  // Default values to restore on Reset
  const defaultData = {
    predefinedCollege: "hit",
    collegeName: "Heritage Institute of Technology Kolkata",
    courseName: "",
    courseCode: "",
    studentName: "",
    rollNo: "",
    deptName: "",
    section: "",
    year: "",
    semester: "",
    primaryColor: "#111827",
    secondaryColor: "#3b82f6",
    watermarkEnabled: true,
    watermarkOpacity: 6,
    borderEnabled: true,
    signaturesEnabled: true
  };

  // ==========================================
  // 3. TAB CONTROLLER
  // ==========================================
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active tab buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Toggle active panels
      const targetPaneId = button.getAttribute('data-tab');
      tabPanes.forEach(pane => {
        if (pane.id === targetPaneId) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });

      // Recalculate preview scale on tab changes
      setTimeout(fitPaperToViewport, 50);
    });
  });

  // ==========================================
  // 4. REAL-TIME DATA SYNCING LOGIC
  // ==========================================

  // Map input nodes to preview nodes (Only Core Fields)
  const syncMap = [
    { input: inputCollegeName, view: viewCollegeName, placeholder: "YOUR COLLEGE NAME" },
    { input: inputCourseName, view: viewCourseName, placeholder: "Course Name Here" },
    { input: inputCourseCode, view: viewCourseCode, placeholder: "CODE" },
    { input: inputStudentName, view: viewStudentName, placeholder: "Student Full Name" },
    { input: inputRollNo, view: viewRollNo, placeholder: "Roll Number" },
    { input: inputDeptName, view: viewDeptName, placeholder: "Department (Dept)" },
    { input: inputSection, view: viewSection, placeholder: "Section" },
    { input: inputYear, view: viewYear, placeholder: "Year" },
    { input: inputSemester, view: viewSemester, placeholder: "Semester" }
  ];

  // Perform full visual synchronization
  function syncAllFields() {
    syncMap.forEach(item => {
      const val = item.input.value.trim();
      if (val === "") {
        item.view.textContent = item.placeholder;
      } else {
        item.view.textContent = val;
      }
    });
  }

  // Attach dynamic triggers to all inputs
  syncMap.forEach(item => {
    item.input.addEventListener('input', () => {
      const val = item.input.value.trim();
      if (val === "") {
        item.view.textContent = item.placeholder;
      } else {
        item.view.textContent = val;
      }
      saveToLocalStorage();
    });
  });

  // ==========================================
  // 5. COLOR PICKERS & BRANDING PRESETS
  // ==========================================
  function updateColors(primary, secondary) {
    // Update state & input values
    colorPrimary.value = primary;
    colorSecondary.value = secondary;
    
    // Update HEX labels
    colorPrimaryHex.textContent = primary.toUpperCase();
    colorSecondaryHex.textContent = secondary.toUpperCase();
    
    // Set custom CSS variables directly onto paper
    assignmentPaper.style.setProperty('--primary-color', primary);
    assignmentPaper.style.setProperty('--secondary-color', secondary);

    saveToLocalStorage();
  }

  // Color picker event listeners
  colorPrimary.addEventListener('input', (e) => {
    updateColors(e.target.value, colorSecondary.value);
    removeActivePresetClass();
  });

  colorSecondary.addEventListener('input', (e) => {
    updateColors(colorPrimary.value, e.target.value);
    removeActivePresetClass();
  });

  // Clear presets active state when picker is customized
  function removeActivePresetClass() {
    presetButtons.forEach(btn => btn.classList.remove('active'));
  }

  // Bind click logic to Preset Swatches
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      presetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const primary = btn.getAttribute('data-primary');
      const secondary = btn.getAttribute('data-secondary');
      
      updateColors(primary, secondary);
    });
  });

  // ==========================================
  // 6. LOGO UPLOADER & SVG CREST ENGINE
  // ==========================================
  function updateCollegeLogo() {
    const selectedCollege = selectPredefinedCollege.value;
    
    if (selectedCollege !== 'custom' && institutionDatabase[selectedCollege]) {
      const svgCode = institutionDatabase[selectedCollege].logoSvg;
      paperCollegeLogo.innerHTML = svgCode;
      paperWatermarkLogo.innerHTML = svgCode;
      logoUploadWrapper.classList.add('collapsed');
    } else {
      logoUploadWrapper.classList.remove('collapsed');
      if (appState.logoDataUrl) {
        paperCollegeLogo.innerHTML = `<img src="${appState.logoDataUrl}" alt="College Logo">`;
        paperWatermarkLogo.innerHTML = `<img src="${appState.logoDataUrl}" alt="College Watermark">`;
      } else {
        paperCollegeLogo.innerHTML = defaultSvgCrest;
        paperWatermarkLogo.innerHTML = defaultSvgCrest;
      }
    }
  }

  function setupLogo(dataUrl) {
    if (dataUrl) {
      appState.logoDataUrl = dataUrl;
      
      // Setup image nodes in UI
      logoUploadedImg.src = dataUrl;
      uploadPrompt.classList.add('hidden');
      uploadPreview.classList.remove('hidden');
    } else {
      appState.logoDataUrl = null;
      uploadPrompt.classList.remove('hidden');
      uploadPreview.classList.add('hidden');
      logoUploadedImg.src = "";
    }
    updateCollegeLogo();
    saveToLocalStorage();
  }

  // Logo file picker trigger
  logoDropzone.addEventListener('click', (e) => {
    if (e.target.closest('#btn-remove-logo')) return; // Avoid trigger when clicking delete icon
    inputLogoFile.click();
  });

  inputLogoFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleImageFile(file);
  });

  // Drag & drop logic
  ['dragenter', 'dragover'].forEach(eventName => {
    logoDropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      logoDropzone.classList.add('dragover');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    logoDropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      logoDropzone.classList.remove('dragover');
    }, false);
  });

  logoDropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const file = dt.files[0];
    if (file) handleImageFile(file);
  });

  function handleImageFile(file) {
    if (!file.type.startsWith('image/')) {
      alert('Error: Please upload a valid image file (PNG, JPG, SVG).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Error: File size exceeds 2MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setupLogo(e.target.result);
    };
    reader.readAsDataURL(file);
  }

  // Remove Logo click
  btnRemoveLogo.addEventListener('click', (e) => {
    e.stopPropagation();
    inputLogoFile.value = ""; // clear file pointer
    setupLogo(null);
  });

  // Pre-defined college dropdown listener
  selectPredefinedCollege.addEventListener('change', () => {
    const selected = selectPredefinedCollege.value;
    if (selected !== 'custom' && institutionDatabase[selected]) {
      const data = institutionDatabase[selected];
      inputCollegeName.value = data.name;
      viewCollegeName.textContent = data.name;
      updateColors(data.primaryColor, data.secondaryColor);
      removeActivePresetClass();
    }
    updateCollegeLogo();
    saveToLocalStorage();
  });

  // ==========================================
  // 7. TEMPLATES & EXTRA SETTINGS TOGGLES
  // ==========================================

  // Template Card Swapper
  templateCards.forEach(card => {
    card.addEventListener('click', () => {
      templateCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      
      const tmpl = card.getAttribute('data-template');
      appState.selectedTemplate = tmpl;

      // Update paper class
      assignmentPaper.className = assignmentPaper.className.replace(/template-\S+/g, `template-${tmpl}`);
      
      saveToLocalStorage();
      setTimeout(fitPaperToViewport, 50);
    });
  });

  // Font Pairing dropdown selector
  selectFontPairing.addEventListener('change', (e) => {
    const font = e.target.value;
    appState.selectedFont = font;
    assignmentPaper.className = assignmentPaper.className.replace(/font-\S+/g, font);
    saveToLocalStorage();
  });

  // Watermark toggle trigger
  toggleWatermark.addEventListener('change', (e) => {
    if (e.target.checked) {
      paperWatermarkLogo.style.display = "flex";
      watermarkOpacityWrapper.style.opacity = "1";
      watermarkOpacityWrapper.style.pointerEvents = "all";
    } else {
      paperWatermarkLogo.style.display = "none";
      watermarkOpacityWrapper.style.opacity = "0.4";
      watermarkOpacityWrapper.style.pointerEvents = "none";
    }
    saveToLocalStorage();
  });

  // Watermark opacity slider
  sliderWatermarkOpacity.addEventListener('input', (e) => {
    const val = e.target.value;
    watermarkOpacityValue.textContent = `${val}%`;
    assignmentPaper.style.setProperty('--watermark-opacity', val / 100);
    saveToLocalStorage();
  });

  // Signatures toggle trigger
  toggleSignatures.addEventListener('change', (e) => {
    if (e.target.checked) {
      paperSignaturesBlock.classList.add('show-signatures');
    } else {
      paperSignaturesBlock.classList.remove('show-signatures');
    }
    saveToLocalStorage();
  });

  // Page Border frame toggle
  toggleBorder.addEventListener('change', (e) => {
    if (e.target.checked) {
      assignmentPaper.classList.add('show-border');
    } else {
      assignmentPaper.classList.remove('show-border');
    }
    saveToLocalStorage();
  });

  // Editor guidelines toggle
  toggleGuidelines.addEventListener('change', (e) => {
    if (e.target.checked) {
      assignmentPaper.classList.add('show-guidelines');
    } else {
      assignmentPaper.classList.remove('show-guidelines');
    }
    saveToLocalStorage();
  });

  // Inject and dynamically update @page style to match size toggles precisely when saving to PDF
  function updatePrintPageSize() {
    let styleEl = document.getElementById('print-page-size-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'print-page-size-style';
      document.head.appendChild(styleEl);
    }
    const sizeName = appState.currentSize === 'letter' ? 'letter' : 'A4';
    styleEl.innerHTML = `@media print { @page { size: ${sizeName}; margin: 0; } }`;
  }

  // Size buttons (A4 vs Letter)
  btnSizeToggle.forEach(btn => {
    btn.addEventListener('click', () => {
      btnSizeToggle.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const size = btn.getAttribute('data-size');
      appState.currentSize = size;
      
      assignmentPaper.className = assignmentPaper.className.replace(/size-\S+/g, `size-${size}`);
      
      updatePrintPageSize();
      saveToLocalStorage();
      setTimeout(fitPaperToViewport, 50);
    });
  });

  // ==========================================
  // 8. HIGH QUALITY PREVIEW ZOOM SYSTEM
  // ==========================================

  function updateZoomLabel() {
    zoomLevelLabel.textContent = `${Math.round(appState.zoomScale * 100)}%`;
    assignmentPaper.style.setProperty('--paper-zoom', appState.zoomScale);
    
    // Calculate and set scaled dimensions on the layout wrapper to prevent layout footprint overflow
    const paperWidth = appState.currentSize === 'a4' ? 210 : 215.9; // in mm
    const paperHeight = appState.currentSize === 'a4' ? 297 : 279.4; // in mm
    
    const paperLayoutWrapper = document.getElementById('paper-layout-wrapper');
    if (paperLayoutWrapper) {
      paperLayoutWrapper.style.width = `${paperWidth * appState.zoomScale}mm`;
      paperLayoutWrapper.style.height = `${paperHeight * appState.zoomScale}mm`;
    }
  }

  // Fit cover page to the editor viewport elegantly
  function fitPaperToViewport() {
    const pad = 40; // padding inside container
    const viewWidth = previewPanel.clientWidth - pad;
    const viewHeight = previewPanel.clientHeight - 50 - pad; // subtract toolbar height & pad
    
    const paperWidth = appState.currentSize === 'a4' ? 210 : 215.9; // mm
    const paperHeight = appState.currentSize === 'a4' ? 297 : 279.4; // mm
    
    const paperWidthPx = paperWidth * 3.779527559; // convert mm to px
    const paperHeightPx = paperHeight * 3.779527559;
    
    const scaleX = viewWidth / paperWidthPx;
    const scaleY = viewHeight / paperHeightPx;
    
    // Pick the tightest bound to fit completely
    appState.zoomScale = Math.min(scaleX, scaleY, 1.25); // Cap fitting zoom
    updateZoomLabel();
  }

  btnZoomIn.addEventListener('click', () => {
    appState.zoomScale = Math.min(appState.zoomScale + 0.1, 2.0);
    updateZoomLabel();
  });

  btnZoomOut.addEventListener('click', () => {
    appState.zoomScale = Math.max(appState.zoomScale - 0.1, 0.4);
    updateZoomLabel();
  });

  btnZoomReset.addEventListener('click', () => {
    fitPaperToViewport();
  });

  // Window resizing handles zoom recalibration
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitPaperToViewport, 150);
  });

  // ==========================================
  // 9. APP WORKFLOW: DEMO DATA, RESET & LOCALSTORAGE
  // ==========================================

  // Populate data fields
  function applyDataset(data) {
    selectPredefinedCollege.value = data.predefinedCollege || 'custom';
    inputCollegeName.value = data.collegeName;
    inputCourseName.value = data.courseName;
    inputCourseCode.value = data.courseCode;
    inputStudentName.value = data.studentName;
    inputRollNo.value = data.rollNo;
    inputDeptName.value = data.deptName;
    inputSection.value = data.section;
    inputYear.value = data.year;
    inputSemester.value = data.semester;

    updateCollegeLogo();

    // Apply design variables
    toggleWatermark.checked = data.watermarkEnabled;
    sliderWatermarkOpacity.value = data.watermarkOpacity;
    watermarkOpacityValue.textContent = `${data.watermarkOpacity}%`;
    assignmentPaper.style.setProperty('--watermark-opacity', data.watermarkOpacity / 100);
    
    if (data.watermarkEnabled) {
      paperWatermarkLogo.style.display = "flex";
      watermarkOpacityWrapper.style.opacity = "1";
      watermarkOpacityWrapper.style.pointerEvents = "all";
    } else {
      paperWatermarkLogo.style.display = "none";
      watermarkOpacityWrapper.style.opacity = "0.4";
      watermarkOpacityWrapper.style.pointerEvents = "none";
    }

    toggleSignatures.checked = data.signaturesEnabled !== false;
    if (toggleSignatures.checked) {
      paperSignaturesBlock.classList.add('show-signatures');
    } else {
      paperSignaturesBlock.classList.remove('show-signatures');
    }

    toggleBorder.checked = data.borderEnabled;
    if (data.borderEnabled) {
      assignmentPaper.classList.add('show-border');
    } else {
      assignmentPaper.classList.remove('show-border');
    }

    updateColors(data.primaryColor, data.secondaryColor);
    
    // Re-highlight preset button matching color
    removeActivePresetClass();
    presetButtons.forEach(btn => {
      if (btn.getAttribute('data-primary') === data.primaryColor && btn.getAttribute('data-secondary') === data.secondaryColor) {
        btn.classList.add('active');
      }
    });

    syncAllFields();
    saveToLocalStorage();
  }

  // Load Demo Data Action
  btnDemo.addEventListener('click', () => {
    applyDataset(demoData);
    setupLogo(null); // Restore Heritage fallback shield SVG
    fitPaperToViewport();
  });

  // Reset/Clear Action
  btnReset.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all fields? This will delete your current configuration.')) {
      applyDataset(defaultData);
      setupLogo(null);
      
      // Reset template classes
      templateCards.forEach(c => c.classList.remove('active'));
      document.querySelector('[data-template="heritage"]').classList.add('active');
      appState.selectedTemplate = 'heritage';
      assignmentPaper.className = "paper template-heritage font-modern show-border show-guidelines size-a4";
      
      selectFontPairing.value = "font-modern";
      appState.selectedFont = "font-modern";
 
      btnSizeToggle.forEach(b => b.classList.remove('active'));
      document.querySelector('[data-size="a4"]').classList.add('active');
      appState.currentSize = 'a4';
 
      localStorage.removeItem('unisheet_state_v4');
      localStorage.removeItem('unisheet_form_data_v4');
      
      updatePrintPageSize();
      fitPaperToViewport();
    }
  });

  // UI Theme Toggle (Dark/Light App)
  btnThemeToggle.addEventListener('click', () => {
    if (bodyElement.classList.contains('dark-mode')) {
      bodyElement.classList.replace('dark-mode', 'light-mode');
      btnThemeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
      appState.currentTheme = 'light';
    } else {
      bodyElement.classList.replace('light-mode', 'dark-mode');
      btnThemeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
      appState.currentTheme = 'dark';
    }
    saveToLocalStorage();
  });

  // PDF Printing trigger
  btnPrintTop.addEventListener('click', () => {
    window.print();
  });

  // ==========================================
  // 10. LOCALSTORAGE ENGINES
  // ==========================================
  function saveToLocalStorage() {
    const formData = {
      collegeName: inputCollegeName.value,
      courseName: inputCourseName.value,
      courseCode: inputCourseCode.value,
      studentName: inputStudentName.value,
      rollNo: inputRollNo.value,
      deptName: inputDeptName.value,
      section: inputSection.value,
      year: inputYear.value,
      semester: inputSemester.value
    };
    localStorage.setItem('unisheet_form_data_v4', JSON.stringify(formData));

    const designState = {
      theme: appState.currentTheme,
      template: appState.selectedTemplate,
      font: appState.selectedFont,
      primaryColor: colorPrimary.value,
      secondaryColor: colorSecondary.value,
      logoData: appState.logoDataUrl,
      watermarkEnabled: toggleWatermark.checked,
      watermarkOpacity: sliderWatermarkOpacity.value,
      signaturesEnabled: toggleSignatures.checked,
      borderEnabled: toggleBorder.checked,
      guidelinesEnabled: toggleGuidelines.checked,
      size: appState.currentSize,
      predefinedCollege: selectPredefinedCollege.value
    };
    localStorage.setItem('unisheet_state_v4', JSON.stringify(designState));
  }

  function loadFromLocalStorage() {
    const cachedForm = localStorage.getItem('unisheet_form_data_v4');
    const cachedState = localStorage.getItem('unisheet_state_v4');

    if (cachedForm && cachedState) {
      try {
        const form = JSON.parse(cachedForm);
        const state = JSON.parse(cachedState);

        // Populate forms
        inputCollegeName.value = form.collegeName || "";
        inputCourseName.value = form.courseName || "";
        inputCourseCode.value = form.courseCode || "";
        inputStudentName.value = form.studentName || "";
        inputRollNo.value = form.rollNo || "";
        inputDeptName.value = form.deptName || "";
        inputSection.value = form.section || "";
        inputYear.value = form.year || "";
        inputSemester.value = form.semester || "";

        // Restore selectPredefinedCollege selection
        selectPredefinedCollege.value = state.predefinedCollege || 'custom';

        // Restore logo
        if (state.logoData) {
          setupLogo(state.logoData);
        } else {
          setupLogo(null);
        }

        // Apply templates classes
        appState.selectedTemplate = state.template || 'heritage';
        templateCards.forEach(c => {
          c.classList.remove('active');
          if (c.getAttribute('data-template') === appState.selectedTemplate) {
            c.classList.add('active');
          }
        });

        appState.selectedFont = state.font || 'font-modern';
        selectFontPairing.value = appState.selectedFont;

        appState.currentSize = state.size || 'a4';
        btnSizeToggle.forEach(b => {
          b.classList.remove('active');
          if (b.getAttribute('data-size') === appState.currentSize) {
            b.classList.add('active');
          }
        });

        // Reassemble class string
        assignmentPaper.className = `paper template-${appState.selectedTemplate} ${appState.selectedFont} size-${appState.currentSize}`;

        // Border & Guidelines status
        toggleBorder.checked = state.borderEnabled !== false;
        if (toggleBorder.checked) assignmentPaper.classList.add('show-border');
        
        toggleGuidelines.checked = state.guidelinesEnabled !== false;
        if (toggleGuidelines.checked) assignmentPaper.classList.add('show-guidelines');

        // Signatures status
        toggleSignatures.checked = state.signaturesEnabled !== false;
        if (toggleSignatures.checked) {
          paperSignaturesBlock.classList.add('show-signatures');
        } else {
          paperSignaturesBlock.classList.remove('show-signatures');
        }

        // Watermark config
        toggleWatermark.checked = state.watermarkEnabled !== false;
        sliderWatermarkOpacity.value = state.watermarkOpacity || 6;
        watermarkOpacityValue.textContent = `${sliderWatermarkOpacity.value}%`;
        assignmentPaper.style.setProperty('--watermark-opacity', sliderWatermarkOpacity.value / 100);
        
        if (toggleWatermark.checked) {
          paperWatermarkLogo.style.display = "flex";
          watermarkOpacityWrapper.style.opacity = "1";
          watermarkOpacityWrapper.style.pointerEvents = "all";
        } else {
          paperWatermarkLogo.style.display = "none";
          watermarkOpacityWrapper.style.opacity = "0.4";
          watermarkOpacityWrapper.style.pointerEvents = "none";
        }

        // Colors
        const pCol = state.primaryColor || '#111827';
        const sCol = state.secondaryColor || '#3b82f6';
        updateColors(pCol, sCol);

        // App theme
        appState.currentTheme = state.theme || 'dark';
        if (appState.currentTheme === 'light') {
          bodyElement.classList.replace('dark-mode', 'light-mode');
          btnThemeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
          bodyElement.classList.replace('light-mode', 'dark-mode');
          btnThemeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }

        syncAllFields();
        updatePrintPageSize();
        return;
 
      } catch (err) {
        console.warn("Could not read localstorage caches, restoring defaults.", err);
      }
    }
 
    // Default Fallback Initializer
    applyDataset(defaultData);
    setupLogo(null);
    updatePrintPageSize();
  }

  // ==========================================
  // 11. BOOTSTRAP INITIALIZATION
  // ==========================================
  loadFromLocalStorage();
  
  // Set up initial fit scaling in editor viewport after rendering cycles complete
  setTimeout(() => {
    fitPaperToViewport();
  }, 100);

});
