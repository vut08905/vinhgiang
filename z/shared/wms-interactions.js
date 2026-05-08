/**
 * WMS Vĩnh Giang - Shared Interactions
 * Handles: Tab switching, Modal popups, Sidebar auto-close
 */

document.addEventListener('DOMContentLoaded', function() {
  // ═══════════════════════════════════════════════
  // 1. TAB SWITCHING (Generic)
  // ═══════════════════════════════════════════════
  document.querySelectorAll('[data-tab-group]').forEach(tabGroup => {
    const groupId = tabGroup.dataset.tabGroup;
    const tabs = tabGroup.querySelectorAll('[data-tab]');
    const panels = document.querySelectorAll(`[data-tab-panel="${groupId}"]`);
    
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetTab = tab.dataset.tab;
        // Deactivate all tabs
        tabs.forEach(t => {
          t.classList.remove('text-blue-600','font-semibold','font-bold','border-blue-600','border-secondary','text-secondary','active-tab','bg-white','shadow-sm','border','border-slate-200');
          t.classList.add('text-slate-500','font-medium','border-transparent');
        });
        // Activate clicked tab
        tab.classList.remove('text-slate-500','font-medium','border-transparent');
        const style = tabGroup.dataset.tabStyle || 'underline';
        if (style === 'pill') {
          tab.classList.add('bg-white','text-blue-600','font-semibold','shadow-sm','border','border-slate-200');
        } else {
          tab.classList.add('text-blue-600','font-semibold','border-blue-600');
        }
        // Show/hide panels
        panels.forEach(p => {
          p.style.display = p.dataset.tabId === targetTab ? '' : 'none';
        });
      });
    });
  });

  // ═══════════════════════════════════════════════
  // 2. MODAL / POPUP SYSTEM
  // ═══════════════════════════════════════════════
  document.querySelectorAll('[data-modal-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.dataset.modalOpen;
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('[data-modal]');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    });
  });

  // Close modal on backdrop click
  document.querySelectorAll('[data-modal]').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    });
  });

  // ═══════════════════════════════════════════════
  // 3. SIDEBAR AUTO-CLOSE DROPDOWNS
  // ═══════════════════════════════════════════════
  document.querySelectorAll('.nav-group button').forEach(btn => {
    btn.addEventListener('click', () => {
      // Close all other dropdowns
      document.querySelectorAll('.nav-group').forEach(group => {
        const otherBtn = group.querySelector('button');
        const otherMenu = otherBtn ? otherBtn.nextElementSibling : null;
        if (otherBtn !== btn && otherMenu && !otherMenu.classList.contains('hidden')) {
          otherMenu.classList.add('hidden');
          const arrow = otherBtn.querySelector('.arrow');
          if (arrow) arrow.classList.remove('rotate-180');
        }
      });
    });
  });
});
