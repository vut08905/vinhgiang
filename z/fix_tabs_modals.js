const fs = require('fs');
const path = require('path');
const basePath = 'd:\\Vinh Giang';

// Helper: add shared JS script before </body>
function addSharedJS(content) {
  if (content.includes('wms-interactions.js')) return content;
  return content.replace('</body>', '<script src="../shared/wms-interactions.js"></script>\n</body>');
}

// ═══════════════════════════════════════════════
// 1. PHIẾU NHẬP KHO - Tabs + Modal
// ═══════════════════════════════════════════════
function fixPhieuNhapKho() {
  const fp = path.join(basePath, 'nhapkho', 'phieunhapkho.html');
  let c = fs.readFileSync(fp, 'utf8');

  // Fix tabs: wrap in data-tab-group, add data-tab to buttons
  c = c.replace(
    '<div class="flex items-center border-b border-slate-200">',
    '<div class="flex items-center border-b border-slate-200" data-tab-group="nhapkho">'
  );
  c = c.replace(
    /<button class="px-6 py-3 text-sm font-semibold active-tab flex items-center gap-2">([\s\S]*?)Phiếu yêu cầu nhập/,
    '<button class="px-6 py-3 text-sm font-semibold text-blue-600 border-b-2 border-blue-600 flex items-center gap-2" data-tab="yeucau">$1Phiếu yêu cầu nhập'
  );
  c = c.replace(
    /(<button class="px-6 py-3 text-sm font-medium text-slate-500 hover:text-slate-700 flex items-center gap-2">[\s\S]*?)Nhập đột xuất/,
    '$1Nhập đột xuất'.replace('<button', '<button data-tab="dotxuat"')
  );
  // Simpler approach: just replace the whole tab section
  c = c.replace(
    /<!-- Tabs -->[\s\S]*?<\/div>\s*(?=<!-- Dashboard Stats)/,
    `<!-- Tabs -->
<div class="flex items-center border-b border-slate-200" data-tab-group="nhapkho">
<button class="px-6 py-3 text-sm font-semibold text-blue-600 border-b-2 border-blue-600 flex items-center gap-2" data-tab="yeucau">
<span class="material-symbols-outlined text-[20px]" data-icon="description">description</span>
Phiếu yêu cầu nhập
</button>
<button class="px-6 py-3 text-sm font-medium text-slate-500 border-b-2 border-transparent hover:text-slate-700 flex items-center gap-2" data-tab="dotxuat">
<span class="material-symbols-outlined text-[20px]" data-icon="bolt">bolt</span>
Nhập đột xuất
</button>
<button class="px-6 py-3 text-sm font-medium text-slate-500 border-b-2 border-transparent hover:text-slate-700 flex items-center gap-2" data-tab="nhaptam">
<span class="material-symbols-outlined text-[20px]" data-icon="pending_actions">pending_actions</span>
Phiếu nhập tạm
</button>
</div>
`
  );

  // Wrap existing content in first tab panel
  c = c.replace(
    '<!-- Dashboard Stats Bento Grid -->',
    '<div data-tab-panel="nhapkho" data-tab-id="yeucau">\n<!-- Dashboard Stats Bento Grid -->'
  );
  // Close first panel and add other panels before footer
  c = c.replace(
    /(<\/div>\s*<\/div>\s*<\/div>\s*)(<!-- Footer Shell -->|<footer)/,
    `</div>
<!-- TAB: Nhập đột xuất -->
<div data-tab-panel="nhapkho" data-tab-id="dotxuat" style="display:none">
<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-6">
<div class="bg-white p-lg rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
<div class="w-12 h-12 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined">bolt</span></div>
<div><p class="text-label-md text-slate-500 uppercase tracking-wider">Phiếu tạm đang mở</p><p class="font-h1 text-2xl text-slate-900">4</p></div>
</div>
<div class="bg-white p-lg rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
<div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined">hourglass_top</span></div>
<div><p class="text-label-md text-slate-500 uppercase tracking-wider">Chờ kế toán xử lý</p><p class="font-h1 text-2xl text-slate-900">3</p></div>
</div>
<div class="bg-white p-lg rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
<div class="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined">check_circle</span></div>
<div><p class="text-label-md text-slate-500 uppercase tracking-wider">Đã chuẩn hóa</p><p class="font-h1 text-2xl text-slate-900">8</p></div>
</div>
</div>
<div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
<div class="p-md border-b border-slate-100 flex items-center justify-between">
<div class="relative"><span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">search</span>
<input class="pl-10 pr-4 py-2 w-72 bg-slate-50 border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" placeholder="Tìm phiếu nhập tạm..." type="text"/></div>
<button class="bg-secondary text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700" data-modal-open="modal-phieu-nhap-tam"><span class="material-symbols-outlined text-[18px]">add</span>Tạo phiếu nhập tạm</button>
</div>
<table class="w-full text-left border-collapse">
<thead><tr class="bg-slate-50/50 border-b border-slate-100">
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Số phiếu tạm</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Ngày nhận</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Nguồn hàng</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Người giao</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Lý do</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Trạng thái</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider text-center">Thao tác</th>
</tr></thead>
<tbody class="divide-y divide-slate-100">
<tr class="hover:bg-slate-50 transition-colors">
<td class="px-6 py-4 font-data-mono text-blue-600 font-semibold">PT-2026-0011</td>
<td class="px-6 py-4 text-sm text-slate-600">03/05/2026 14:30</td>
<td class="px-6 py-4 text-sm text-slate-900">NCC - Giao đột xuất</td>
<td class="px-6 py-4 text-sm text-slate-600">Trần Văn B</td>
<td class="px-6 py-4 text-sm text-slate-600">Hàng về trước phiếu</td>
<td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">Chờ KT xử lý</span></td>
<td class="px-6 py-4"><div class="flex justify-center gap-2">
<button class="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"><span class="material-symbols-outlined text-[20px]">visibility</span></button>
<button class="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"><span class="material-symbols-outlined text-[20px]">edit</span></button>
</div></td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="px-6 py-4 font-data-mono text-blue-600 font-semibold">PT-2026-0012</td>
<td class="px-6 py-4 text-sm text-slate-600">04/05/2026 09:15</td>
<td class="px-6 py-4 text-sm text-slate-900">Hàng trả lại</td>
<td class="px-6 py-4 text-sm text-slate-600">Lê Văn C</td>
<td class="px-6 py-4 text-sm text-slate-600">Khách trả hàng lỗi</td>
<td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">Chờ KT xử lý</span></td>
<td class="px-6 py-4"><div class="flex justify-center gap-2">
<button class="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"><span class="material-symbols-outlined text-[20px]">visibility</span></button>
</div></td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- TAB: Phiếu nhập tạm (KT xử lý) -->
<div data-tab-panel="nhapkho" data-tab-id="nhaptam" style="display:none">
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter mb-6">
<div class="bg-white p-lg rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
<div class="w-12 h-12 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined">assignment_late</span></div>
<div><p class="text-label-md text-slate-500 uppercase tracking-wider">Phiếu tạm chờ chuẩn hóa</p><p class="font-h1 text-2xl text-slate-900">3</p></div>
</div>
<div class="bg-white p-lg rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
<div class="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined">task_alt</span></div>
<div><p class="text-label-md text-slate-500 uppercase tracking-wider">Đã hoàn thành chuẩn hóa</p><p class="font-h1 text-2xl text-slate-900">15</p></div>
</div>
</div>
<div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
<table class="w-full text-left border-collapse">
<thead><tr class="bg-slate-50/50 border-b border-slate-100">
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Số phiếu tạm</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Ngày nhận</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Mã hàng tạm</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Tên hàng</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider text-right">Số lượng</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider">Trạng thái</th>
<th class="px-6 py-4 text-label-md text-slate-500 font-semibold uppercase tracking-wider text-center">Thao tác</th>
</tr></thead>
<tbody class="divide-y divide-slate-100">
<tr class="hover:bg-slate-50 transition-colors">
<td class="px-6 py-4 font-data-mono text-blue-600 font-semibold">PT-2026-0008</td>
<td class="px-6 py-4 text-sm text-slate-600">01/05/2026</td>
<td class="px-6 py-4 text-sm font-data-mono text-amber-600">TMP-SKU-001</td>
<td class="px-6 py-4 text-sm text-slate-900">Nước giặt loại mới (chưa xác định)</td>
<td class="px-6 py-4 text-sm text-right font-data-mono">50</td>
<td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">Tồn tạm</span></td>
<td class="px-6 py-4"><div class="flex justify-center gap-2">
<button class="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"><span class="material-symbols-outlined text-[20px]">edit</span></button>
<button class="p-1.5 text-emerald-500 hover:text-emerald-700 hover:bg-emerald-50 rounded"><span class="material-symbols-outlined text-[20px]">check_circle</span></button>
</div></td>
</tr>
</tbody>
</table>
</div>
</div>
$1`
  );

  // Add "Tạo phiếu nhập mới" modal trigger
  c = c.replace(
    'Tạo phiếu nhập mới\n                    </button>',
    'Tạo phiếu nhập mới\n                    </button>'.replace('<button', '<button data-modal-open="modal-phieu-nhap"')
  );
  // Actually replace the button properly
  c = c.replace(
    /<button class="bg-secondary text-white px-5 py-2\.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700 active:scale-95 transition-all">\s*<span class="material-symbols-outlined text-\[18px\]" data-icon="add">add<\/span>\s*Tạo phiếu nhập mới\s*<\/button>/,
    '<button class="bg-secondary text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700 active:scale-95 transition-all" data-modal-open="modal-phieu-nhap"><span class="material-symbols-outlined text-[18px]" data-icon="add">add</span>Tạo phiếu nhập mới</button>'
  );

  // Add modals before </body>
  const modalPhieuNhap = `
<!-- Modal: Tạo phiếu nhập mới -->
<div id="modal-phieu-nhap" data-modal class="hidden fixed inset-0 z-[100] items-center justify-center bg-black/50 backdrop-blur-sm">
<div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-4">
<div class="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 rounded-t-2xl">
<h3 class="text-lg font-bold text-slate-900 flex items-center gap-2"><span class="material-symbols-outlined text-blue-600">add_circle</span>Tạo phiếu yêu cầu nhập</h3>
<button data-modal-close class="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200"><span class="material-symbols-outlined">close</span></button>
</div>
<div class="p-6 space-y-4">
<div class="grid grid-cols-2 gap-4">
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Mã phiếu</label><input class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50" value="PN-2026-0507" readonly/></div>
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Loại nhập <span class="text-red-500">*</span></label><select class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"><option>Nhập từ NCC</option><option>Hàng trả lại</option></select></div>
</div>
<div class="grid grid-cols-2 gap-4">
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Nhà cung cấp <span class="text-red-500">*</span></label><select class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"><option>-- Chọn NCC --</option><option>Công ty TNHH Lavie</option><option>Acecook Việt Nam</option><option>Masan Consumer</option><option>Unilever Việt Nam</option><option>Nestlé Việt Nam</option><option>Vinamilk</option></select></div>
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Ngày dự kiến nhập <span class="text-red-500">*</span></label><input class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" type="date"/></div>
</div>
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Kho nhận</label><select class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"><option>Kho chính - Vĩnh Giang</option></select></div>
<div><label class="block text-sm font-semibold text-slate-700 mb-2">Danh sách hàng hóa</label>
<table class="w-full text-left border border-slate-200 rounded-lg overflow-hidden">
<thead><tr class="bg-slate-50"><th class="px-3 py-2 text-xs font-bold text-slate-500">Mã hàng</th><th class="px-3 py-2 text-xs font-bold text-slate-500">Tên sản phẩm</th><th class="px-3 py-2 text-xs font-bold text-slate-500 text-right">SL yêu cầu</th><th class="px-3 py-2 text-xs font-bold text-slate-500">ĐVT</th><th class="px-3 py-2 text-xs font-bold text-slate-500 text-center">Xóa</th></tr></thead>
<tbody class="divide-y divide-slate-100">
<tr><td class="px-3 py-2"><input class="w-full px-2 py-1 border rounded text-sm" placeholder="SKU..."/></td><td class="px-3 py-2"><input class="w-full px-2 py-1 border rounded text-sm" placeholder="Tên SP"/></td><td class="px-3 py-2"><input class="w-20 px-2 py-1 border rounded text-sm text-right" type="number" placeholder="0"/></td><td class="px-3 py-2"><select class="px-2 py-1 border rounded text-sm"><option>Thùng</option><option>Kiện</option><option>Chai</option><option>Gói</option></select></td><td class="px-3 py-2 text-center"><button class="text-red-400 hover:text-red-600"><span class="material-symbols-outlined text-lg">delete</span></button></td></tr>
</tbody>
</table>
<button class="mt-2 text-sm text-blue-600 font-semibold flex items-center gap-1 hover:underline"><span class="material-symbols-outlined text-lg">add</span>Thêm dòng hàng</button>
</div>
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Ghi chú</label><textarea class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" rows="2" placeholder="Ghi chú thêm..."></textarea></div>
</div>
<div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
<button data-modal-close class="px-5 py-2 border border-slate-300 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-100">Hủy</button>
<button class="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700">Tạo phiếu</button>
</div>
</div>
</div>
<!-- Modal: Tạo phiếu nhập tạm -->
<div id="modal-phieu-nhap-tam" data-modal class="hidden fixed inset-0 z-[100] items-center justify-center bg-black/50 backdrop-blur-sm">
<div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-4">
<div class="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-amber-50 rounded-t-2xl">
<h3 class="text-lg font-bold text-slate-900 flex items-center gap-2"><span class="material-symbols-outlined text-amber-600">bolt</span>Tạo phiếu nhập tạm (Đột xuất)</h3>
<button data-modal-close class="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200"><span class="material-symbols-outlined">close</span></button>
</div>
<div class="p-6 space-y-4">
<div class="grid grid-cols-2 gap-4">
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Nguồn hàng <span class="text-red-500">*</span></label><select class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"><option>NCC giao đột xuất</option><option>Hàng trả lại</option><option>Khác</option></select></div>
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Người giao <span class="text-red-500">*</span></label><input class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Tên người giao hàng"/></div>
</div>
<div class="grid grid-cols-2 gap-4">
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Ngày giờ nhận</label><input class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" type="datetime-local"/></div>
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Ảnh chứng từ</label><input class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" type="file" accept="image/*"/></div>
</div>
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Lý do nhập đột xuất <span class="text-red-500">* (Bắt buộc)</span></label><textarea class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" rows="2" placeholder="Lý do bắt buộc phải điền..."></textarea></div>
<div><label class="block text-sm font-semibold text-slate-700 mb-1">Ghi chú</label><textarea class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" rows="2" placeholder="Ghi chú thêm..."></textarea></div>
</div>
<div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
<button data-modal-close class="px-5 py-2 border border-slate-300 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-100">Hủy</button>
<button class="px-5 py-2 bg-amber-600 text-white rounded-lg text-sm font-semibold hover:bg-amber-700">Tạo phiếu tạm</button>
</div>
</div>
</div>`;

  c = addSharedJS(c);
  c = c.replace('<script src="../shared/wms-interactions.js"></script>', modalPhieuNhap + '\n<script src="../shared/wms-interactions.js"></script>');
  
  fs.writeFileSync(fp, c, 'utf8');
  console.log('DONE: phieunhapkho.html (tabs + modals)');
}

// Run
fixPhieuNhapKho();

// ═══════════════════════════════════════════════
// QUICK FIX: Add shared JS to ALL other files
// ═══════════════════════════════════════════════
const allFiles = [
  'dashboard/dashboard.html',
  'nhapkho/quanlypallet.html',
  'vanhanh/vanhanhxenang.html',
  'vanhanh/theodoikhuchoxuat.html',
  'tonkhovabaocao/tracuutonkho.html',
  'tonkhovabaocao/hethongbaocao.html',
  'kiemke/quanlykiemke.html',
  'hethong/khaibaosanpham.html',
  'hethong/quanlynguoidung.html',
  'hethong/cauhinhhethong.html',
  'hethong/nhatkyhoatdong.html',
  'taikhoan/canhan.html',
];

allFiles.forEach(f => {
  const fp = path.join(basePath, f);
  if (!fs.existsSync(fp)) return;
  let c = fs.readFileSync(fp, 'utf8');
  c = addSharedJS(c);
  fs.writeFileSync(fp, c, 'utf8');
});

console.log('DONE: Added shared JS to all files');
console.log('\nPhase 1 complete. Run fix_tabs_modals_2.js for remaining files.');
