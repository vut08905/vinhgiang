const fs = require('fs');
const files = [
  'nhapkho/phieunhapkho.html',
  'tonkhovabaocao/tracuutonkho.html',
  'kiemke/quanlykiemke.html',
  'hethong/khaibaosanpham.html',
  'hethong/cauhinhhethong.html',
  'tonkhovabaocao/hethongbaocao.html'
];

files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const lines = c.split('\n');
  console.log('\n=== ' + f + ' ===');
  lines.forEach((l, i) => {
    if (l.includes('data-tab-panel') || l.includes('data-tab-id') || l.includes('data-modal-open') || l.includes('id="modal-')) {
      console.log('L' + (i + 1) + ': ' + l.trim().substring(0, 150));
    }
  });
});
