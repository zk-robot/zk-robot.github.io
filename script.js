// ==================== 全局变量 ====================
let currentMonthIndex = 2; // 当前月份索引 (0-11，2代表3月)
let currentHutaoIndex = 0;
let currentRotateIndex = 0;
let hutaoInterval = null;
let rotateInterval = null;

// 月份配置数据
const months = [
    { name: "一月", fileName: "January.png", days: 31 },
    { name: "二月", fileName: "February.png", days: 28 },
    { name: "三月", fileName: "March.png", days: 31 },
    { name: "四月", fileName: "April.png", days: 30 },
    { name: "五月", fileName: "May.png", days: 31 },
    { name: "六月", fileName: "June.png", days: 30 },
    { name: "七月", fileName: "July.png", days: 31 },
    { name: "八月", fileName: "August.png", days: 31 },
    { name: "九月", fileName: "September.png", days: 30 },
    { name: "十月", fileName: "October.png", days: 31 },
    { name: "十一月", fileName: "November.png", days: 30 },
    { name: "十二月", fileName: "December.png", days: 31 }
];

// ==================== 日历功能 ====================
function initCalendar() {
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const goTodayBtn = document.getElementById('goToday');
    
    if (prevMonthBtn) prevMonthBtn.addEventListener('click', () => changeMonth(-1));
    if (nextMonthBtn) nextMonthBtn.addEventListener('click', () => changeMonth(1));
    if (goTodayBtn) goTodayBtn.addEventListener('click', goToToday);
    
    updateCalendarDisplay();
}

function updateCalendarDisplay() {
    const month = months[currentMonthIndex];
    const today = new Date();
    const currentYear = today.getFullYear();
    
    const monthLabel = document.getElementById('currentMonthLabel');
    if (monthLabel) {
        monthLabel.textContent = `${month.name} ${currentYear}`;
    }
    
    const monthImage = document.getElementById('monthImage');
    if (monthImage) {
        monthImage.src = `assets/calendar/${month.fileName}`;
        monthImage.alt = `${month.name}日历`;
    }
}

function changeMonth(delta) {
    currentMonthIndex += delta;
    
    if (currentMonthIndex < 0) {
        currentMonthIndex = 11;
    } else if (currentMonthIndex > 11) {
        currentMonthIndex = 0;
    }
    
    updateCalendarDisplay();
}

function goToToday() {
    const today = new Date();
    currentMonthIndex = today.getMonth();
    updateCalendarDisplay();
}

// ==================== 胡桃轮播功能 ====================
function initHutaoRotation() {
    if (hutaoInterval) clearInterval(hutaoInterval);
    
    updateHutaoImage();
    
    hutaoInterval = setInterval(() => {
        nextHutao();
    }, 5000);
}

function updateHutaoImage() {
    const imgElement = document.getElementById('hutaoImage');
    if (!imgElement) return;
    
    const index = currentHutaoIndex + 1;
    let extension = 'png';
    if (index === 4 || index === 5 || index === 7 || index === 9 || index === 11) {
        extension = 'jpeg';
    } else if (index === 10) {
        extension = 'jpg';
    }
    
    imgElement.src = `assets/hutao/胡桃${index}.${extension}`;
    imgElement.alt = `胡桃图片 ${index}`;
    
    imgElement.style.opacity = '0.7';
    setTimeout(() => {
        imgElement.style.opacity = '1';
    }, 50);
}

function nextHutao() {
    currentHutaoIndex = (currentHutaoIndex + 1) % 12;
    updateHutaoImage();
}

// ==================== 轮换图片功能 ====================
function initRotateRotation() {
    if (rotateInterval) clearInterval(rotateInterval);
    
    updateRotateImage();
    
    rotateInterval = setInterval(() => {
        nextRotate();
    }, 4000);
}

function updateRotateImage() {
    const imgElement = document.getElementById('rotateImage');
    if (!imgElement) return;
    
    const index = currentRotateIndex + 1;
    let extension = 'jpg';
    
    if (index === 4 || index === 5) {
        extension = 'png';
    } else if (index === 9 || index === 11 || index === 12) {
        extension = 'jpeg';
    }
    
    imgElement.src = `assets/rotate/轮换图片${index}.${extension}`;
    imgElement.alt = `轮换图片 ${index}`;
    
    imgElement.style.opacity = '0.7';
    setTimeout(() => {
        imgElement.style.opacity = '1';
    }, 50);
}

function nextRotate() {
    currentRotateIndex = (currentRotateIndex + 1) % 12;
    updateRotateImage();
}

// ==================== 主展厅功能 ====================

// 角色图鉴数据
const charactersData = [
    // 原神角色
    { id: 1, name: "胡桃", game: "genshin", title: "往生堂堂主", image: "assets/characters/genshin/1.png", description: "璃月港往生堂堂主，掌控生死边界的神秘少女。古灵精怪，却又对生死有着深刻的理解。" },
    { id: 2, name: "神里绫华", game: "genshin", title: "白鹭公主", image: "assets/characters/genshin/2.png", description: "稻妻社奉行神里家的大小姐，端庄优雅，剑术高超。深受稻妻人民爱戴的白鹭公主。" },
    { id: 3, name: "芙宁娜", game: "genshin", title: "水之女神", image: "assets/characters/genshin/3.jpg", description: "枫丹的水之女神，司掌公正与审判。在神座上演绎着属于自己的命运戏剧。" },
    { id: 4, name: "可莉", game: "genshin", title: "火花骑士", image: "assets/characters/genshin/4.png", description: "西风骑士团火花骑士，热爱爆炸与冒险的小小魔女。蒙德城的「逃跑太阳」。" },
    
    // 崩坏：星穹铁道角色
    { id: 5, name: "遐蝶", game: "starrail", title: "记忆行者", image: "assets/characters/starrail/1.png", description: "在记忆的星海中徜徉的旅者，能够读取和编织他人的记忆碎片。" },
    { id: 6, name: "风堇", game: "starrail", title: "星穹信使", image: "assets/characters/starrail/2.png", description: "银河中的信使，掌握着星穹间的通讯秘密。如风般自由，如堇花般神秘。" },
    { id: 7, name: "长月夜", game: "starrail", title: "永夜守望者", image: "assets/characters/starrail/3.png", description: "守护着某个被遗忘星球的守望者，与长月为伴，见证着宇宙的寂静与变迁。" },
    { id: 8, name: "昔涟", game: "starrail", title: "时光涟漪", image: "assets/characters/starrail/4.png", description: "能够感知和操纵时间涟漪的存在，在时间的河流中留下独特的印记。" },
    
    // 绝区零角色
    { id: 9, name: "星见雅", game: "zzz", title: "星空观测者", image: "assets/characters/zzz/1.png", description: "新艾利都的天文观测员，通过星空解读都市的命运轨迹。" },
    { id: 10, name: "扳机", game: "zzz", title: "机械师", image: "assets/characters/zzz/2.png", description: "精通各种机械装置的技师，新艾利都地下赛车界的传奇人物。" },
    { id: 11, name: "猫又", game: "zzz", title: "影之忍者", image: "assets/characters/zzz/3.png", description: "如猫般敏捷的忍者，在都市的阴影中执行着神秘的任务。" },
    { id: 12, name: "爱丽丝", game: "zzz", title: "梦境编织者", image: "assets/characters/zzz/4.png", description: "能够进入和编织他人梦境的能力者，在新艾利都的夜晚守护着人们的梦。" }
];

// 初始化主展厅
function initMainExhibition() {
    console.log("初始化主展厅...");
    
    // 1. 标签页切换功能
    initTabSwitcher();
    
    // 2. 初始化角色图鉴
    initCharactersGallery();
    
    // 3. 初始化世界巡礼的交互
    initWorldsInteraction();
    
    // 4. 初始化模态框事件
    initModalEvents();
}

// 标签页切换
function initTabSwitcher() {
    console.log("初始化标签页切换...");
    
    const tabs = document.querySelectorAll('.tab');
    const sections = document.querySelectorAll('.exhibition-section');
    
    if (tabs.length === 0 || sections.length === 0) {
        console.error("未找到标签页或展厅内容区域");
        return;
    }
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            console.log(`切换到标签: ${tabId}`);
            
            // 移除所有标签的active类
            tabs.forEach(t => t.classList.remove('active'));
            // 添加当前标签的active类
            tab.classList.add('active');
            
            // 隐藏所有内容区域
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // 显示对应的内容区域
            const activeSection = document.getElementById(`${tabId}-tab`);
            if (activeSection) {
                activeSection.classList.add('active');
            }
        });
    });
    
    console.log("标签页切换初始化完成");
}

// 获取游戏名称
function getGameName(gameCode) {
    switch(gameCode) {
        case 'starrail': return '崩坏：星穹铁道';
        case 'genshin': return '原神';
        case 'zzz': return '绝区零';
        default: return '';
    }
}

// 初始化角色图鉴
function initCharactersGallery() {
    console.log("初始化角色图鉴...");
    
    const grid = document.querySelector('.characters-grid');
    const filterButtons = document.querySelectorAll('.character-filter .filter-btn');
    
    if (!grid) {
        console.error("未找到角色网格容器");
        return;
    }
    
    // 生成角色卡片
    function generateCharacterCards(filter = 'all') {
        console.log(`生成角色卡片，筛选条件: ${filter}`);
        grid.innerHTML = '';
        
        const filteredCharacters = charactersData.filter(character => {
            if (filter === 'all') return true;
            return character.game === filter;
        });
        
        console.log(`找到 ${filteredCharacters.length} 个角色`);
        
        filteredCharacters.forEach(character => {
            const card = document.createElement('div');
            card.className = 'character-card';
            card.setAttribute('data-id', character.id);
            
            card.innerHTML = `
                <div class="character-image" style="background-image: url('${character.image}')">
                    <div class="character-game-tag ${character.game}">${getGameName(character.game)}</div>
                </div>
                <div class="character-info">
                    <h4>${character.name}</h4>
                    <p class="character-title">${character.title}</p>
                    <p class="character-desc">${character.description}</p>
                </div>
            `;
            grid.appendChild(card);
            
            // 为角色卡片添加点击事件
            card.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                console.log(`点击角色卡片，ID: ${id}`);
                showCharacterDetail(id);
            });
        });
        
        if (filteredCharacters.length === 0) {
            grid.innerHTML = '<div class="no-characters"><p>暂无角色数据</p></div>';
        }
    }
    
    // 初始加载
    generateCharacterCards('all');
    
    // 过滤器功能
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log(`点击筛选按钮: ${this.getAttribute('data-filter')}`);
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            generateCharacterCards(filter);
        });
    });
    
    console.log("角色图鉴初始化完成");
}

// 初始化模态框事件
function initModalEvents() {
    console.log("初始化模态框事件...");
    
    const modal = document.getElementById('characterModal');
    if (!modal) {
        console.error("未找到角色模态框");
        return;
    }
    
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    if (overlay) {
        overlay.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    // 按ESC键关闭模态框
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
    
    console.log("模态框事件初始化完成");
}

// 显示角色详情
function showCharacterDetail(id) {
    console.log(`显示角色详情，ID: ${id}`);
    
    const character = charactersData.find(c => c.id == id);
    if (!character) {
        console.error(`未找到ID为 ${id} 的角色`);
        return;
    }
    
    const modal = document.getElementById('characterModal');
    const image = document.getElementById('modalCharacterImage');
    const name = document.getElementById('modalCharacterName');
    const title = document.getElementById('modalCharacterTitle');
    const desc = document.getElementById('modalCharacterDesc');
    const game = document.getElementById('modalCharacterGame');
    
    if (!modal || !image || !name || !title || !desc || !game) {
        console.error("模态框元素未找到");
        return;
    }
    
    // 设置模态框内容
    image.style.backgroundImage = `url('${character.image}')`;
    name.textContent = character.name;
    title.textContent = character.title;
    desc.textContent = character.description;
    game.textContent = getGameName(character.game);
    game.className = `modal-game ${character.game}`;
    
    // 显示模态框
    modal.classList.add('active');
}

// 世界巡礼交互
function initWorldsInteraction() {
    console.log("初始化世界巡礼交互...");
    
    const worldCards = document.querySelectorAll('.world-card');
    
    worldCards.forEach(card => {
        const gridItems = card.querySelectorAll('.grid-item');
        
        // 检查图片是否加载成功
        gridItems.forEach(item => {
            const bgImage = item.style.backgroundImage;
            const imgUrl = bgImage.replace('url("', '').replace('")', '');
            console.log(`检查图片: ${imgUrl}`);
            
            // 预加载图片检查
            const img = new Image();
            img.onload = function() {
                console.log(`图片加载成功: ${imgUrl}`);
            };
            img.onerror = function() {
                console.error(`图片加载失败: ${imgUrl}`);
                item.style.backgroundColor = '#f0f0f0';
                item.innerHTML = '<div class="image-error"><i class="fas fa-image"></i><p>图片未找到</p></div>';
            };
            img.src = imgUrl;
            
            // 为每个网格项添加点击事件
            item.addEventListener('click', function() {
                const world = card.getAttribute('data-world');
                console.log(`查看${getGameName(world)}的世界图片`);
            });
        });
    });
    
    console.log("世界巡礼交互初始化完成");
}

// ==================== 页面加载初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM加载完成");
    
    // 根据当前页面初始化不同功能
    if (document.querySelector('.gallery-page') || document.querySelector('.exhibition-page')) {
        // 主展厅页面
        console.log('时空绘卷廊主展厅已加载');
        initMainExhibition();
    } else if (document.querySelector('.cover-page')) {
        // 封面页面
        console.log('时空绘卷廊入口已加载');
        
        // 初始化日历（如果日历元素存在）
        if (document.getElementById('monthImage')) {
            initCalendar();
        }
        
        // 初始化轮播
        if (document.getElementById('hutaoImage')) {
            initHutaoRotation();
        }
        if (document.getElementById('rotateImage')) {
            initRotateRotation();
        }
    }
    
    // 添加调试样式
    const style = document.createElement('style');
    style.textContent = `
        .image-error {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            color: #999;
            font-size: 0.9rem;
        }
        .image-error i {
            font-size: 2rem;
            margin-bottom: 10px;
        }
        .no-characters {
            grid-column: 1 / -1;
            text-align: center;
            padding: 50px;
            color: #999;
        }
    `;
    document.head.appendChild(style);
});