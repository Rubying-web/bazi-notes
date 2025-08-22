// custom.js
// 左侧目录交互功能 - 为MkDocs添加自定义侧边栏功能

// 当DOM内容加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 等待Material主题完成初始化
  setTimeout(initializeSidebar, 300);
});

function initializeSidebar() {
  // 清理重复的导航项
  cleanupDuplicateNavItems();
  
  // 添加站点标题
  addSidebarHeader();
  
  // 添加图标
  addIconsToNavItems();
  
  // 高亮当前项
  highlightActiveNavItem();
  
  // 响应式处理
  handleResponsiveLayout();
}

// 清理重复导航项
function cleanupDuplicateNavItems() {
  const primaryNav = document.querySelector('.md-nav--primary');
  if (!primaryNav) return;
  
  // 获取所有顶级导航项
  const topLevelItems = primaryNav.querySelectorAll('> .md-nav__list > .md-nav__item');
  const hrefSet = new Set();
  
  topLevelItems.forEach(item => {
    const link = item.querySelector('.md-nav__link');
    if (link && link.getAttribute('href')) {
      const href = link.getAttribute('href');
      
      if (hrefSet.has(href)) {
        // 移除重复项
        item.remove();
      } else {
        hrefSet.add(href);
        
        // 移除嵌套的子导航（Material主题自动生成的）
        const nestedNav = item.querySelector('.md-nav');
        if (nestedNav) {
          nestedNav.remove();
        }
        
        // 确保顶级导航项正确显示
        item.style.display = 'block';
        item.style.opacity = '1';
        item.style.visibility = 'visible';
      }
    }
  });
  
  console.log('导航项清理完成');
}

// 添加站点标题函数
function addSidebarHeader() {
  if (document.querySelector('.sidebar-header')) return;
  
  const primaryNav = document.querySelector('.md-nav--primary .md-nav__list');
  if (primaryNav) {
    const headerHtml = `
      <div class="sidebar-header">
        <div class="site-title">八字命理学习笔记</div>
        <div class="site-subtitle">探索传统命理学的奥秘</div>
      </div>
    `;
    primaryNav.insertAdjacentHTML('beforebegin', headerHtml);
  }
}

// 为导航项添加图标函数
function addIconsToNavItems() {
  const icons = {
    'index.md': 'home',
    '01.md': 'yin-yang',
    '02.md': 'balance-scale',
    '03.md': 'sun',
    '04.md': 'tree',
    '05.md': 'feather',
    '06.md': 'link',
    '07.md': 'box-open',
    '08.md': 'users',
    '09.md': 'brain',
    '10.md': 'chart-line',
    '11.md': 'heart',
    '12.md': 'puzzle-piece'
  };
  
  const navItems = document.querySelectorAll('.md-nav--primary > .md-nav__list > .md-nav__item > .md-nav__link');
  
  navItems.forEach(item => {
    if (item.querySelector('i')) return;
    
    for (const [key, icon] of Object.entries(icons)) {
      if (item.getAttribute('href') && item.getAttribute('href').includes(key)) {
        const iconElement = document.createElement('i');
        iconElement.className = `fas fa-${icon}`;
        iconElement.style.marginRight = '10px';
        iconElement.style.width = '16px';
        iconElement.style.textAlign = 'center';
        item.insertBefore(iconElement, item.firstChild);
        break;
      }
    }
  });
}

// 高亮当前活动菜单项函数
function highlightActiveNavItem() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.md-nav--primary > .md-nav__list > .md-nav__item > .md-nav__link');
  
  // 先移除所有活动类
  navLinks.forEach(link => {
    link.classList.remove('md-nav__link--active');
  });
  
  // 添加当前活动类
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href.replace(/\.md$/, ''))) {
      link.classList.add('md-nav__link--active');
    }
  });
}

// 响应式布局处理函数
function handleResponsiveLayout() {
  function checkWidth() {
    if (window.innerWidth < 1219) {
      document.body.classList.add('mobile-view');
    } else {
      document.body.classList.remove('mobile-view');
    }
  }
  
  checkWidth();
  window.addEventListener('resize', checkWidth);
}