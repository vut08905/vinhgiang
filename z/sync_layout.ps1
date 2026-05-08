# Script to sync sidebar/header/footer across all WMS pages
# Reference: dashboard.html

$basePath = "d:\Vinh Giang"
$dashFile = Join-Path $basePath "dashboard\dashboard.html"
$dashContent = Get-Content $dashFile -Raw -Encoding UTF8

# Extract dashboard sidebar (lines 108-212 = <aside>...</aside>)
$dashSidebar = [regex]::Match($dashContent, '(?s)<!-- Sidebar Wrapper.*?</aside>').Value

# Extract dashboard header (lines 213-232)  
$dashHeader = [regex]::Match($dashContent, '(?s)<!-- Top Navigation Bar -->.*?</header>').Value

# Extract dashboard footer
$dashFooter = [regex]::Match($dashContent, '(?s)<!-- Footer Area -->.*?</footer>').Value

# Extract dashboard head (tailwind config + style)
$dashHead = [regex]::Match($dashContent, '(?s)<script id="tailwind-config">.*?</style>').Value

Write-Host "Dashboard sidebar length: $($dashSidebar.Length)"
Write-Host "Dashboard header length: $($dashHeader.Length)"
Write-Host "Dashboard footer length: $($dashFooter.Length)"
Write-Host "Dashboard head length: $($dashHead.Length)"

# Files to process with their page titles and active menu info
$files = @(
    @{path="vanhanh\vanhanhxenang.html"; title="Vận hành Xe nâng"; activeGroup="vanhanh"; activeSub="Vận hành Xe nâng"},
    @{path="vanhanh\theodoikhuchoxuat.html"; title="Theo dõi Khu chờ xuất"; activeGroup="vanhanh"; activeSub="Theo dõi Khu chờ xuất"},
    @{path="nhapkho\phieunhapkho.html"; title="Phiếu Nhập kho"; activeGroup="nhapkho"; activeSub="Phiếu Nhập kho"},
    @{path="nhapkho\quanlypallet.html"; title="Quản lý Pallet"; activeGroup="nhapkho"; activeSub="Quản lý Pallet"},
    @{path="tonkhovabaocao\tracuutonkho.html"; title="Tra cứu Tồn kho"; activeGroup="tonkho"; activeSub="Tra cứu Tồn kho"},
    @{path="tonkhovabaocao\hethongbaocao.html"; title="Hệ thống Báo cáo"; activeGroup="tonkho"; activeSub="Hệ thống Báo cáo"},
    @{path="kiemke\quanlykiemke.html"; title="Quản lý Kiểm kê"; activeGroup="kiemke"; activeSub="Quản lý Kiểm kê"},
    @{path="hethong\khaibaosanpham.html"; title="Khai báo Sản phẩm"; activeGroup="hethong"; activeSub="Khai báo Sản phẩm"},
    @{path="hethong\quanlynguoidung.html"; title="Quản lý Người dùng"; activeGroup="hethong"; activeSub="Quản lý Người dùng"},
    @{path="hethong\cauhinhhethong.html"; title="Cấu hình Hệ thống"; activeGroup="hethong"; activeSub="Cấu hình Hệ thống"},
    @{path="hethong\nhatkyhoatdong.html"; title="Nhật ký hoạt động"; activeGroup="hethong"; activeSub="Audit Log"},
    @{path="taikhoan\canhan.html"; title="Hồ sơ cá nhân"; activeGroup="hoso"; activeSub="Hồ sơ"}
)

foreach ($f in $files) {
    $fp = Join-Path $basePath $f.path
    if (-not (Test-Path $fp)) {
        Write-Host "SKIP (not found): $($f.path)"
        continue
    }
    
    $content = Get-Content $fp -Raw -Encoding UTF8
    $title = $f.title
    $activeGroup = $f.activeGroup
    $activeSub = $f.activeSub
    
    # Build sidebar with correct active state
    $sidebar = $dashSidebar
    
    # First, reset dashboard active state  
    $sidebar = $sidebar -replace 'class="flex items-center space-x-3 px-4 py-3 rounded-lg text-white bg-blue-600/10 border-r-4 border-blue-500 font-semibold transition-colors duration-200"', 'class="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors duration-200"'
    
    # Open the correct dropdown based on activeGroup
    if ($activeGroup -eq "nhapkho") {
        # Open Nhap kho dropdown (remove 'hidden' from its submenu)
        $sidebar = $sidebar -replace '(Nhập kho.*?<div class=")hidden( pl-9)', '$1$2'
        # Highlight the active sub-item
        $sidebar = $sidebar -replace "(<a class=`"block py-2 px-2 text-sm text-slate-400 hover:text-white transition-colors`" href=`"#`">)($activeSub)(</a>)", '<a class="block py-2 px-2 text-sm text-white font-semibold transition-colors" href="#">$2$3'
    }
    elseif ($activeGroup -eq "vanhanh") {
        $sidebar = $sidebar -replace '(Vận hành.*?<div class=")hidden( pl-9)', '$1$2'
        $sidebar = $sidebar -replace "(<a class=`"block py-2 px-2 text-sm text-slate-400 hover:text-white transition-colors`" href=`"#`">)($activeSub)(</a>)", '<a class="block py-2 px-2 text-sm text-white font-semibold transition-colors" href="#">$2$3'
    }
    elseif ($activeGroup -eq "tonkho") {
        $sidebar = $sidebar -replace '(Tồn kho.*?<div class=")hidden( pl-9)', '$1$2'
        $sidebar = $sidebar -replace "(<a class=`"block py-2 px-2 text-sm text-slate-400 hover:text-white transition-colors`" href=`"#`">)($activeSub)(</a>)", '<a class="block py-2 px-2 text-sm text-white font-semibold transition-colors" href="#">$2$3'
    }
    elseif ($activeGroup -eq "kiemke") {
        $sidebar = $sidebar -replace '(Kiểm kê.*?<div class=")hidden( pl-9)', '$1$2'
        $sidebar = $sidebar -replace "(<a class=`"block py-2 px-2 text-sm text-slate-400 hover:text-white transition-colors`" href=`"#`">)($activeSub)(</a>)", '<a class="block py-2 px-2 text-sm text-white font-semibold transition-colors" href="#">$2$3'
    }
    elseif ($activeGroup -eq "hethong") {
        $sidebar = $sidebar -replace '(Hệ thống.*?<div class=")hidden( pl-9)', '$1$2'
        $sidebar = $sidebar -replace "(<a class=`"block py-2 px-2 text-sm text-slate-400 hover:text-white transition-colors`" href=`"#`">)($activeSub)(</a>)", '<a class="block py-2 px-2 text-sm text-white font-semibold transition-colors" href="#">$2$3'
    }
    elseif ($activeGroup -eq "hoso") {
        # Highlight "Ho so" in footer section
        $sidebar = $sidebar -replace '(<a class="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors duration-200" href="#">\s*<span class="material-symbols-outlined" data-icon="account_circle">account_circle</span>\s*<span class="">Hồ sơ</span>)', '<a class="flex items-center space-x-3 px-4 py-3 rounded-lg text-white bg-blue-600/10 border-r-4 border-blue-500 font-semibold transition-colors duration-200" href="#"><span class="material-symbols-outlined" data-icon="account_circle">account_circle</span><span class="">Hồ sơ</span>'
    }
    
    # Build header with correct page title
    $header = $dashHeader -replace 'Dashboard Quản lý', $title
    
    # Now replace in the file content
    # 1. Replace head section (tailwind config + style)
    $content = [regex]::Replace($content, '(?s)<script id="tailwind-config">.*?</style>', $dashHead)
    
    # 2. Replace sidebar
    $content = [regex]::Replace($content, '(?s)<!-- Sidebar.*?</aside>', $sidebar)
    if ($content -match '(?s)<aside.*?</aside>') {
        $content = [regex]::Replace($content, '(?s)<aside.*?</aside>', $sidebar)
    }
    
    # 3. Replace header  
    $content = [regex]::Replace($content, '(?s)<!-- Top.*?Bar.*?-->.*?</header>', $header)
    if ($content -match '(?s)<header.*?</header>') {
        $content = [regex]::Replace($content, '(?s)<header.*?</header>', $header)
    }
    
    # 4. Replace footer
    $content = [regex]::Replace($content, '(?s)<!-- Footer.*?</footer>', $dashFooter)
    if ($content -match '(?s)<footer.*?</footer>') {
        $content = [regex]::Replace($content, '(?s)<footer.*?</footer>', $dashFooter)
    }
    
    # 5. Fix body tag and main tag to match dashboard
    $content = $content -replace '<body[^>]*>', '<body class="bg-surface text-on-surface antialiased">'
    
    # Ensure main tag matches dashboard pattern
    $content = [regex]::Replace($content, '<main[^>]*>', '<main class="ml-64 pt-24 pb-12 px-8 min-h-screen">')
    
    # 6. Fix html tag
    $content = $content -replace '<html[^>]*>', '<html class="light" lang="vi">'
    
    # Save
    [System.IO.File]::WriteAllText($fp, $content, [System.Text.Encoding]::UTF8)
    Write-Host "DONE: $($f.path) -> title='$title'"
}

Write-Host "`nAll files synchronized!"
