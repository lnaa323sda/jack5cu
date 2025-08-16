// Script data với thêm script cho demo phân trang
const scriptDatabase = {
    'bloxfruit-farm': {
        title: 'Blox Fruits Auto Farm',
        game: 'Blox Fruits',
        description: 'Script auto farm hoàn chỉnh với đầy đủ tính năng farming và quest.',
        features: ['Auto Farm Level', 'Auto Quest', 'Auto Stats', 'Fruit Notifier', 'Auto Raid'],
        code: `-- Blox Fruits Auto Farm Script
loadstring(game:HttpGet("https://raw.githubusercontent.com/REDzHUB/BloxFruits/main/redz9999"))()`,
        instructions: [
            'Mở Roblox và vào game Blox Fruits',
            'Mở executor (Synapse X, Krnl, etc.)',
            'Copy script và paste vào executor',
            'Bấm Execute để chạy script',
            'Chờ GUI load và config theo ý muốn',
            'Enjoy farming!'
        ]
    },
    'bloxfruit-pvp': {
        title: 'Blox Fruits PvP Hub',
        game: 'Blox Fruits', 
        description: 'Script PvP chuyên nghiệp với aimbot và combat assist.',
        features: ['Aimbot System', 'Combo Assistant', 'Ken Prediction', 'Auto Dodge'],
        code: `-- Blox Fruits PvP Hub
loadstring(game:HttpGet("https://raw.githubusercontent.com/Hosvile/Refinement/main/MC%3ABF"))()`,
        instructions: ['Vào Blox Fruits PvP mode', 'Chạy script trên executor', 'Mở GUI và bật các tính năng cần thiết']
    },
    'bloxfruit-sea': {
        title: 'Blox Fruits Sea Hub',
        game: 'Blox Fruits',
        description: 'Script toàn diện cho việc farm sea event và các hoạt động biển cả.',
        features: ['Auto Sea Beast Hunt', 'Auto Ship Navigation', 'Treasure Map Helper', 'Sea Event Notifier', 'Auto Leviathan Farm'],
        code: `-- Blox Fruits Sea Hub
loadstring(game:HttpGet("https://raw.githubusercontent.com/SeaHub/BloxFruits/main/sea.lua"))()`,
        instructions: ['Vào game Blox Fruits', 'Đi đến Third Sea', 'Chạy script']
    },
    'bloxfruit-finder': {
        title: 'Blox Fruits Fruit Finder',
        game: 'Blox Fruits',
        description: 'Script tìm kiếm trái ác quỷ tự động trên toàn bộ server.',
        features: ['Auto Fruit Detection', 'Server Hop', 'Fruit Notifier', 'Auto Store Fruits', 'Rare Fruit Alert'],
        code: `-- Blox Fruits Fruit Finder
loadstring(game:HttpGet("https://raw.githubusercontent.com/FruitFinder/BloxFruits/main/finder.lua"))()`,
        instructions: ['Chạy script', 'Chọn loại fruit cần tìm', 'Để script tự động server hop']
    },
    'adoptme-auto': {
        title: 'Adopt Me Auto Hatch',
        game: 'Adopt Me',
        description: 'Script tự động hóa mọi hoạt động trong Adopt Me.',
        features: ['Auto Hatch Eggs', 'Pet Calculator', 'Auto Money', 'Trade Protection'],
        code: `-- Adopt Me Auto Everything
loadstring(game:HttpGet("https://raw.githubusercontent.com/TurfuGoldy/GoldyHub/main/Script.lua"))()`,
        instructions: ['Vào game Adopt Me', 'Chạy script', 'Chọn loại egg muốn hatch']
    },
    'adoptme-money': {
        title: 'Adopt Me Money Farm',
        game: 'Adopt Me',
        description: 'Script farm tiền tự động và quản lý tài chính trong Adopt Me.',
        features: ['Auto Money Collection', 'Job Automation', 'Property Management', 'Investment Helper', 'Tax Optimization'],
        code: `-- Adopt Me Money Farm
loadstring(game:HttpGet("https://raw.githubusercontent.com/MoneyFarm/AdoptMe/main/money.lua"))()`,
        instructions: ['Vào Adopt Me', 'Chạy script', 'Chọn job để farm money']
    },
    'adoptme-house': {
        title: 'Adopt Me House Builder',
        game: 'Adopt Me',
        description: 'Script hỗ trợ xây dựng và trang trí nhà cửa tự động.',
        features: ['Auto House Building', 'Furniture Placement', 'Design Templates', 'Room Organization', 'Decoration Helper'],
        code: `-- Adopt Me House Builder
loadstring(game:HttpGet("https://raw.githubusercontent.com/HouseBuilder/AdoptMe/main/builder.lua"))()`,
        instructions: ['Vào nhà của bạn trong Adopt Me', 'Chạy script', 'Chọn template nhà']
    },
    'arsenal-aimbot': {
        title: 'Arsenal Aimbot Pro',
        game: 'Arsenal',
        description: 'Aimbot chính xác và ESP system cho Arsenal.',
        features: ['Silent Aimbot', 'ESP System', 'Wallhack', 'No Recoil', 'Speed Hack', 'Kill Aura'],
        code: `-- Arsenal Aimbot & ESP
loadstring(game:HttpGet("https://raw.githubusercontent.com/Stefanuk12/CBRO/main/loader.lua"))()`,
        instructions: ['Join Arsenal game', 'Execute script', 'Configure aimbot settings']
    },
    'arsenal-skins': {
        title: 'Arsenal Skin Unlocker',
        game: 'Arsenal',
        description: 'Mở khóa tất cả skin vũ khí trong Arsenal miễn phí.',
        features: ['All Skins Unlock', 'Weapon Customizer', 'Kill Effects', 'Emote Unlocker', 'Case Opener'],
        code: `-- Arsenal Skin Unlocker
loadstring(game:HttpGet("https://raw.githubusercontent.com/SkinUnlock/Arsenal/main/skins.lua"))()`,
        instructions: ['Vào Arsenal', 'Chạy script', 'Tất cả skin sẽ được unlock']
    },
    'petsim-farm': {
        title: 'Pet Sim X Auto Farm',
        game: 'Pet Simulator X',
        description: 'Auto farm coins, pets và complete quests tự động.',
        features: ['Auto Collect Coins', 'Auto Open Eggs', 'Pet Auto Upgrade', 'Auto Complete Quests', 'Teleport to Areas', 'Anti AFK System'],
        code: `-- Pet Simulator X Auto Farm
loadstring(game:HttpGet("https://raw.githubusercontent.com/Muhammad6196/Project-WD/main/Mainstring.lua"))()`,
        instructions: ['Enter Pet Simulator X', 'Run the script', 'Enable Auto Collect Coins']
    },
    'brookhaven-hub': {
        title: 'Brookhaven RP Hub',
        game: 'Brookhaven RP',
        description: 'Hub đa chức năng cho roleplay và customization.',
        features: ['House Customization', 'Vehicle Spawner', 'Player Teleport', 'Money Generator', 'Clothing Unlocker', 'RP Commands'],
        code: `-- Brookhaven RP Ultimate Hub
loadstring(game:HttpGet("https://raw.githubusercontent.com/IceMael7/NewIceHub/main/Brookhaven"))()`,
        instructions: ['Join Brookhaven RP', 'Execute the script', 'Use GUI to customize house']
    }
};

// Pagination variables
let currentPage = 1;
const itemsPerPage = 9; // FIXED: Exactly 9 items per page
let currentFilter = 'all';
let allFilteredCards = [];

// Show script modal
function showScript(scriptId) {
    const script = scriptDatabase[scriptId];
    if (!script) return;
    
    const modal = document.getElementById('scriptModal');
    const modalTitle = document.getElementById('modalTitle');
    const scriptInfo = document.getElementById('scriptInfo');
    const scriptCode = document.getElementById('scriptCode');
    const instructionsList = document.getElementById('instructionsList');
    
    modalTitle.textContent = script.title;
    scriptInfo.innerHTML = `
        <p><strong>Game:</strong> ${script.game}</p>
        <p><strong>Mô tả:</strong> ${script.description}</p>
        <p><strong>Tính năng:</strong> ${script.features.join(', ')}</p>
        <p><strong>Cập nhật:</strong> 16/08/2025</p>
        <p><strong>Trạng thái:</strong> <span style="color: #4CAF50;">Đang hoạt động</span></p>
    `;
    scriptCode.value = script.code;
    
    instructionsList.innerHTML = '';
    script.instructions.forEach(instruction => {
        const li = document.createElement('li');
        li.textContent = instruction;
        instructionsList.appendChild(li);
    });
    
    modal.classList.add('active');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Close script modal
function closeScriptModal() {
    const modal = document.getElementById('scriptModal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Copy script from modal
function copyScriptFromModal() {
    const scriptCode = document.getElementById('scriptCode');
    copyScript(scriptCode.value);
}

// Filter scripts by game
function filterScripts(game) {
    currentFilter = game;
    currentPage = 1;
    
    const cards = document.querySelectorAll('.script-card');
    const tabs = document.querySelectorAll('.script-tab');
    
    // Update active tab
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.game === game) {
            tab.classList.add('active');
        }
    });
    
    // Filter cards
    allFilteredCards = Array.from(cards).filter(card => {
        return game === 'all' || card.dataset.game === game;
    });
    
    console.log(`Filtered ${allFilteredCards.length} cards for game: ${game}`);
    
    updatePagination();
    showPage(currentPage);
}

// Show specific page
function showPage(page) {
    const allCards = document.querySelectorAll('.script-card');
    
    // Hide all cards first
    allCards.forEach(card => {
        card.classList.remove('show');
        card.classList.add('hidden');
    });
    
    // Calculate range for current page - FIXED: exactly 9 items per page
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, allFilteredCards.length);
    
    console.log(`Showing page ${page}: items ${startIndex} to ${endIndex-1} of ${allFilteredCards.length}`);
    
    // Show cards for current page with animation
    allFilteredCards.slice(startIndex, endIndex).forEach((card, index) => {
        card.classList.remove('hidden');
        setTimeout(() => {
            card.classList.add('show');
        }, index * 100);
    });
    
    // Update pagination buttons
    updatePaginationButtons();
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(allFilteredCards.length / itemsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    
    console.log(`Total pages: ${totalPages} (${allFilteredCards.length} items, ${itemsPerPage} per page)`);
    
    pageNumbers.innerHTML = '';
    
    // Only show pagination if more than 1 page
    const paginationElement = document.getElementById('pagination');
    if (totalPages <= 1) {
        paginationElement.style.display = 'none';
        return;
    } else {
        paginationElement.style.display = 'flex';
    }
    
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = 'page-number';
        pageBtn.textContent = i;
        pageBtn.onclick = () => goToPage(i);
        
        if (i === currentPage) {
            pageBtn.classList.add('active');
        }
        
        pageNumbers.appendChild(pageBtn);
    }
    
    updatePaginationButtons();
}

// Update pagination buttons state
function updatePaginationButtons() {
    const totalPages = Math.ceil(allFilteredCards.length / itemsPerPage);
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    
    // Update page number buttons
    document.querySelectorAll('.page-number').forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.textContent) === currentPage) {
            btn.classList.add('active');
        }
    });
}

// Go to specific page
function goToPage(page) {
    currentPage = page;
    showPage(page);
    
    // Scroll to top of script grid
    document.getElementById('scriptGrid').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Change page (next/prev)
function changePage(direction) {
    const totalPages = Math.ceil(allFilteredCards.length / itemsPerPage);
    const newPage = currentPage + direction;
    
    if (newPage >= 1 && newPage <= totalPages) {
        goToPage(newPage);
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        closeScriptModal();
    }
});

// Escape key to close modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeScriptModal();
    }
});

// Initialize script page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Script page loaded');
    
    // Small delay to ensure all elements are loaded
    setTimeout(() => {
        filterScripts('all');
    }, 200);
});
