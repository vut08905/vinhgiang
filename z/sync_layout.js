const fs = require('fs');
const path = require('path');
const basePath = 'd:\\Vinh Giang';

// All pages with their relative folder
const pages = {
  dashboard: { folder: 'dashboard', file: 'dashboard.html', title: 'Dashboard Quản lý' },
  phieunhapkho: { folder: 'nhapkho', file: 'phieunhapkho.html', title: 'Phiếu Nhập kho' },
  quanlypallet: { folder: 'nhapkho', file: 'quanlypallet.html', title: 'Quản lý Pallet' },
  vanhanhxenang: { folder: 'vanhanh', file: 'vanhanhxenang.html', title: 'Vận hành Xe nâng' },
  theodoikhuchoxuat: { folder: 'vanhanh', file: 'theodoikhuchoxuat.html', title: 'Theo dõi Khu chờ xuất' },
  tracuutonkho: { folder: 'tonkhovabaocao', file: 'tracuutonkho.html', title: 'Tra cứu Tồn kho' },
  hethongbaocao: { folder: 'tonkhovabaocao', file: 'hethongbaocao.html', title: 'Hệ thống Báo cáo' },
  quanlykiemke: { folder: 'kiemke', file: 'quanlykiemke.html', title: 'Quản lý Kiểm kê' },
  khaibaosanpham: { folder: 'hethong', file: 'khaibaosanpham.html', title: 'Khai báo Sản phẩm' },
  quanlynguoidung: { folder: 'hethong', file: 'quanlynguoidung.html', title: 'Quản lý Người dùng' },
  cauhinhhethong: { folder: 'hethong', file: 'cauhinhhethong.html', title: 'Cấu hình Hệ thống' },
  nhatkyhoatdong: { folder: 'hethong', file: 'nhatkyhoatdong.html', title: 'Nhật ký hoạt động' },
  canhan: { folder: 'taikhoan', file: 'canhan.html', title: 'Hồ sơ cá nhân' },
};

// Helper: get relative path from one page's folder to another page
function relPath(fromFolder, toKey) {
  const to = pages[toKey];
  return `../${to.folder}/${to.file}`;
}

// Build sidebar HTML for a given page key
function buildSidebar(currentKey) {
  const f = pages[currentKey].folder;
  const activeClass = 'flex items-center space-x-3 px-4 py-3 rounded-lg text-white bg-blue-600/10 border-r-4 border-blue-500 font-semibold transition-colors duration-200';
  const inactiveClass = 'flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors duration-200';
  const subActive = 'block py-2 px-2 text-sm text-white font-semibold transition-colors';
  const subInactive = 'block py-2 px-2 text-sm text-slate-400 hover:text-white transition-colors';

  // Which group is open?
  const groupMap = {
    nhapkho: ['phieunhapkho','quanlypallet'],
    vanhanh: ['vanhanhxenang','theodoikhuchoxuat'],
    tonkho: ['tracuutonkho','hethongbaocao'],
    kiemke: ['quanlykiemke'],
    hethong: ['khaibaosanpham','quanlynguoidung','cauhinhhethong','nhatkyhoatdong'],
  };
  let activeGroup = null;
  for (const [g, keys] of Object.entries(groupMap)) {
    if (keys.includes(currentKey)) { activeGroup = g; break; }
  }

  function subMenu(groupKey, label, icon, subKeys) {
    const isOpen = activeGroup === groupKey;
    const hiddenClass = isOpen ? '' : 'hidden ';
    let subs = subKeys.map(k => {
      const cls = k === currentKey ? subActive : subInactive;
      return `<a class="${cls}" href="${relPath(f, k)}">${pages[k].title}</a>`;
    }).join('\n');
    return `<!-- ${label} -->
<div class="nav-group">
<button class="w-full flex items-center justify-between px-4 py-3 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors duration-200" onclick="this.nextElementSibling.classList.toggle('hidden'); this.querySelector('.arrow').classList.toggle('rotate-180')">
<div class="flex items-center space-x-3">
<span class="material-symbols-outlined" data-icon="${icon}">${icon}</span>
<span class="text-sm">${label}</span>
</div>
<span class="material-symbols-outlined text-sm arrow transition-transform duration-200${isOpen ? ' rotate-180' : ''}">expand_more</span>
</button>
<div class="${hiddenClass}pl-9 space-y-1 mt-1 border-l border-slate-800 ml-5"><div class="py-1">
${subs}
</div></div>
</div>`;
  }

  const isDashboard = currentKey === 'dashboard';
  const isHoso = currentKey === 'canhan';
  const dashClass = isDashboard ? activeClass : inactiveClass;
  const hosoActiveClass = isHoso ? activeClass : 'flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors duration-200';

  // Read avatar src from dashboard
  const dashContent = fs.readFileSync(path.join(basePath, 'dashboard', 'dashboard.html'), 'utf8');
  const avatarMatch = dashContent.match(/<img alt="User profile photo"[^>]*src="([^"]+)"/);
  const avatarSrc = avatarMatch ? avatarMatch[1] : '';
  const avatarAlt = dashContent.match(/<img alt="User profile photo"[^>]*data-alt="([^"]+)"/);
  const avatarDataAlt = avatarAlt ? avatarAlt[1] : '';

  return `<aside class="fixed left-0 top-0 h-full w-64 bg-slate-900 dark:bg-black border-r border-slate-800 flex flex-col py-6 z-50">
<div class="px-6 mb-8">
<h1 class="text-xl font-bold text-white tracking-tight">WMS Vĩnh Giang</h1>
<div class="mt-6 flex items-center space-x-3 p-3 bg-slate-800/40 rounded-xl">
<img alt="User profile photo" class="w-10 h-10 rounded-full object-cover border-2 border-blue-500" data-alt="${avatarDataAlt}" src="${avatarSrc}"/>
<div class="flex flex-col">
<span class="text-white font-semibold text-sm">Nguyễn Văn A</span>
<span class="text-blue-400 text-xs font-medium uppercase tracking-wider">Quản lý</span>
</div>
</div>
</div>
<nav class="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-hide">
<a class="${dashClass}" href="${relPath(f, 'dashboard')}">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span>Bảng điều khiển</span>
</a>
${subMenu('nhapkho', 'Nhập kho', 'package_2', ['phieunhapkho', 'quanlypallet'])}
${subMenu('vanhanh', 'Vận hành', 'forklift', ['vanhanhxenang', 'theodoikhuchoxuat'])}
${subMenu('tonkho', 'Tồn kho &amp; BC', 'analytics', ['tracuutonkho', 'hethongbaocao'])}
${subMenu('kiemke', 'Kiểm kê', 'manage_search', ['quanlykiemke'])}
${subMenu('hethong', 'Hệ thống', 'settings', ['khaibaosanpham', 'quanlynguoidung', 'cauhinhhethong', 'nhatkyhoatdong'])}
</nav>
<div class="px-4 mt-auto pt-6 border-t border-slate-800 space-y-1">
<a class="flex items-center justify-between px-4 py-3 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors duration-200" href="#">
<div class="flex items-center space-x-3">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
<span class="">Thông báo</span>
</div>
<span class="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">12</span>
</a>
<a class="${hosoActiveClass}" href="${relPath(f, 'canhan')}">
<span class="material-symbols-outlined" data-icon="account_circle">account_circle</span>
<span class="">Hồ sơ</span>
</a>
<a class="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="logout">logout</span>
<span class="">Đăng xuất</span>
</a>
</div>
</aside>`;
}

// Build header for a given page
function buildHeader(currentKey, fromFolder) {
  const title = pages[currentKey].title;
  return `<header class="fixed top-0 right-0 left-64 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 z-40 flex items-center justify-between px-8">
<div class="flex items-center space-x-4">
<h2 class="text-h2 font-h2 text-primary">${title}</h2>
<div class="h-4 w-px bg-slate-300"></div>
<span class="text-body-sm font-body-sm text-on-surface-variant flex items-center">
<span class="material-symbols-outlined text-sm mr-2" data-icon="calendar_today">calendar_today</span>
05/05/2026 | 15:00
</span>
</div>
<div class="flex items-center space-x-6">
<button class="text-slate-500 hover:text-blue-600 transition-colors">
<span class="material-symbols-outlined" data-icon="search">search</span>
</button>
<button class="relative text-slate-500 hover:text-blue-600 transition-colors">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
<span class="absolute -top-1 -right-1 flex h-2 w-2 rounded-full bg-red-500"></span>
</button>
</div>
</header>`;
}

// Standard footer
const standardFooter = `<footer class="ml-64 bg-slate-50 border-t border-slate-200 py-4 px-8 flex justify-between items-center text-slate-500 text-xs font-mono">
<div class="flex items-center space-x-4">
<span class="font-bold text-slate-900">Vĩnh Giang Logistics</span>
<span class="text-slate-300">|</span>
<span class="">Version 2.4.0-release</span>
<span class="text-slate-300">|</span>
<span class="">Phiên bản: v1.0</span>
</div>
<div class="flex items-center space-x-6">
<span class="">Cập nhật lần cuối: 05/05/2026 15:00</span>
<div class="flex space-x-4">
<a class="hover:text-blue-600 hover:underline transition-all" href="#">Hỗ trợ</a>
<a class="hover:text-blue-600 hover:underline transition-all" href="#">Tài liệu</a>
<a class="hover:text-blue-600 hover:underline transition-all" href="#">Chính sách bảo mật</a>
</div>
</div>
</footer>`;

// Read dashboard head (tailwind config)
const dashContent = fs.readFileSync(path.join(basePath, 'dashboard', 'dashboard.html'), 'utf8');
const headMatch = dashContent.match(/<script id="tailwind-config">[\s\S]*?<\/style>/);
const dashHead = headMatch[0];

// Process all files
for (const [key, pg] of Object.entries(pages)) {
  const fp = path.join(basePath, pg.folder, pg.file);
  if (!fs.existsSync(fp)) { console.log(`SKIP: ${fp}`); continue; }
  
  let content = fs.readFileSync(fp, 'utf8');
  
  // Replace tailwind config
  content = content.replace(/<script id="tailwind-config">[\s\S]*?<\/style>/, dashHead);
  
  // Replace sidebar
  content = content.replace(/<aside[\s\S]*?<\/aside>/, buildSidebar(key));
  
  // Replace header
  content = content.replace(/<header[\s\S]*?<\/header>/, buildHeader(key, pg.folder));
  
  // Replace footer
  content = content.replace(/<footer[\s\S]*?<\/footer>/, standardFooter);
  
  // Fix body/html tags
  content = content.replace(/<body[^>]*>/, '<body class="bg-surface text-on-surface antialiased">');
  content = content.replace(/<html[^>]*>/, '<html class="light" lang="vi">');
  content = content.replace(/<main[^>]*>/, '<main class="ml-64 pt-24 pb-12 px-8 min-h-screen">');
  
  fs.writeFileSync(fp, content, 'utf8');
  console.log(`DONE: ${pg.folder}/${pg.file}`);
}

// Now add links to dashboard content
const dashFp = path.join(basePath, 'dashboard', 'dashboard.html');
let dash = fs.readFileSync(dashFp, 'utf8');

// "Phiếu nhập chênh lệch" card -> link to phieunhapkho
dash = dash.replace(/(Phiếu nhập chênh lệch[\s\S]*?)<\/div>\s*<\/div>/,
  '$1</div><a href="../nhapkho/phieunhapkho.html" class="text-xs text-blue-600 font-semibold hover:underline mt-1 block">Xem chi tiết →</a></div>');

// "Tạo phiếu nhập" buttons -> link to phieunhapkho
dash = dash.replace(/<button class="bg-secondary text-white text-xs font-bold px-4 py-2 rounded hover:bg-blue-700 transition-colors">Tạo phiếu nhập<\/button>/g,
  '<a href="../nhapkho/phieunhapkho.html" class="bg-secondary text-white text-xs font-bold px-4 py-2 rounded hover:bg-blue-700 transition-colors inline-block">Tạo phiếu nhập</a>');

// "Xem tất cả" button in cảnh báo section -> link to tracuutonkho
dash = dash.replace(/<button class="text-blue-600 text-sm font-medium hover:underline">Xem tất cả<\/button>/,
  '<a href="../tonkhovabaocao/tracuutonkho.html" class="text-blue-600 text-sm font-medium hover:underline">Xem tất cả</a>');

fs.writeFileSync(dashFp, dash, 'utf8');
console.log('DONE: Dashboard links added');

console.log('\nAll files synchronized with relative links!');
