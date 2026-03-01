document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    const documentItems = document.querySelectorAll('.document-item');
    const menuItems = document.querySelectorAll('.menu-item');

    // Handle sidebar navigation
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // Hide all content sections
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Show target section
            const targetSection = document.getElementById(target);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // Handle document item clicks
    documentItems.forEach(item => {
        item.addEventListener('click', function() {
            const docType = this.getAttribute('data-doc');
            
            // Hide all content sections
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Show specific document detail based on type
            if (docType === 'org-t') {
                const orgTDetail = document.getElementById('org-t-detail');
                if (orgTDetail) {
                    orgTDetail.classList.add('active');
                }
            } else if (docType === 'org-t2-atendimento') {
                const orgT2Detail = document.getElementById('org-t2-atendimento-detail');
                if (orgT2Detail) {
                    orgT2Detail.classList.add('active');
                }
            } else if (docType === 'org-t2-entrega') {
                const orgT2EntregaDetail = document.getElementById('org-t2-entrega-detail');
                if (orgT2EntregaDetail) {
                    orgT2EntregaDetail.classList.add('active');
                }
            } else if (docType === 'manual-planilha') {
                const manualPlanilhaDetail = document.getElementById('manual-planilha-detail');
                if (manualPlanilhaDetail) {
                    manualPlanilhaDetail.classList.add('active');
                }
            } else if (docType === 'spreadsheet-manual') {
                const spreadsheetManualDetail = document.getElementById('spreadsheet-manual-detail');
                if (spreadsheetManualDetail) {
                    spreadsheetManualDetail.classList.add('active');
                }
            } else if (docType === 'organizacoes') {
                const organizacoes = document.getElementById('organizacoes');
                if (organizacoes) {
                    organizacoes.classList.add('active');
                }
            }
        });
    });

    // Add back button functionality to detail headers
    const detailHeaders = document.querySelectorAll('.content-section:not(#organizacoes) .content-header h1');
    detailHeaders.forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            // Hide all content sections
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Show main organizations section
            const organizacoes = document.getElementById('organizacoes');
            if (organizacoes) {
                organizacoes.classList.add('active');
            }
        });
    });

    // Handle menu item clicks in detail view
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all menu items in the same section
            const parentSection = this.closest('.content-section');
            if (parentSection) {
                const sectionMenuItems = parentSection.querySelectorAll('.menu-item');
                sectionMenuItems.forEach(menu => menu.classList.remove('active'));
            }
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Show corresponding content based on menu item text
            const menuText = this.textContent.trim();
            const contentDetail = parentSection.querySelector('.content-detail');
            
            if (contentDetail) {
                showMenuContent(menuText, contentDetail, parentSection.id);
            }
        });
    });

    // Function to show content based on menu selection
    function showMenuContent(menuText, contentContainer, sectionId) {
        // Hide all content sections within the detail
        const allContentSections = contentContainer.querySelectorAll('.menu-content-section');
        allContentSections.forEach(section => section.style.display = 'none');
        
        // Show the selected content section
        const targetSection = contentContainer.querySelector(`[data-menu="${menuText}"]`);
        if (targetSection) {
            targetSection.style.display = 'block';
        } else {
            // If no specific section found, show all content (default behavior)
            const defaultContent = contentContainer.querySelector('.default-content');
            if (defaultContent) {
                defaultContent.style.display = 'block';
            }
        }
    }

    // Mobile sidebar toggle (if needed)
    function createMobileToggle() {
        const sidebar = document.querySelector('.sidebar');
        
        // Create toggle button for mobile
        const toggleBtn = document.createElement('button');
        toggleBtn.innerHTML = '☰';
        toggleBtn.className = 'mobile-toggle';
        toggleBtn.style.cssText = `
            display: none;
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1001;
            background: #000000;
            color: white;
            border: 1px solid #333333;
            padding: 10px;
            border-radius: 4px;
            font-size: 18px;
            cursor: pointer;
        `;
        
        document.body.appendChild(toggleBtn);
        
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
        
        // Show toggle button on mobile
        function checkMobile() {
            if (window.innerWidth <= 768) {
                toggleBtn.style.display = 'block';
            } else {
                toggleBtn.style.display = 'none';
                sidebar.classList.remove('open');
            }
        }
        
        window.addEventListener('resize', checkMobile);
        checkMobile();
    }
    
    createMobileToggle();

    // Search functionality (basic)
    function addSearchFunctionality() {
        const sidebar = document.querySelector('.sidebar-nav');
        
        // Check if search input already exists
        if (sidebar.querySelector('.search-input')) {
            return; // Don't create duplicate
        }
        
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Buscar documentos...';
        searchInput.className = 'search-input';
        searchInput.style.cssText = `
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            background: #000000;
            border: 1px solid #333333;
            border-radius: 4px;
            color: white;
            font-size: 14px;
        `;
        
        sidebar.insertBefore(searchInput, sidebar.firstChild);
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const navItems = document.querySelectorAll('.nav-item');
            
            navItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
    
    addSearchFunctionality();
});