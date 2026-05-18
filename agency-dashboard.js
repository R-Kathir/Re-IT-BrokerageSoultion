document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50,
        delay: 0,
        anchorPlacement: 'top-bottom',
        disable: 'mobile'
    });

    const sessMail = sessionStorage.getItem("userMail");
    document.getElementById("user-mail").textContent = sessMail || "noUser@mail.com"
    document.getElementById("user-in").textContent = sessMail[0];
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelector('.sidebar-item.active')?.classList.remove('active');
            item.classList.add('active');

            document.querySelector('.dashboard-panel.active')?.classList.remove('active');
            const targetPanel = document.getElementById(`panel-${item.dataset.panel}`);
            if (targetPanel) targetPanel.classList.add('active');

            if (window.innerWidth < 1024) {
                window.closeSidebar();
            }
        });
    });

    window.toggleSidebar = () => {
        const sidebar = document.querySelector('.dashboard-sidebar');
        const toggleBtn = document.getElementById('mobileToggle');
        const backdrop = document.querySelector('.sidebar-backdrop');

        if (sidebar && toggleBtn && backdrop) {
            sidebar.classList.toggle('open');
            toggleBtn.classList.toggle('open');
            backdrop.classList.toggle('open');
            document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
        }
    };

    window.closeSidebar = () => {
        const sidebar = document.querySelector('.dashboard-sidebar');
        const toggleBtn = document.getElementById('mobileToggle');
        const backdrop = document.querySelector('.sidebar-backdrop');

        if (sidebar && toggleBtn && backdrop) {
            sidebar.classList.remove('open');
            toggleBtn.classList.remove('open');
            backdrop.classList.remove('open');
            document.body.style.overflow = '';
        }
    };

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dashboard-sidebar') && !e.target.closest('.mobile-menu-toggle') && !e.target.closest('#mobileToggle')) {
            const sidebar = document.querySelector('.dashboard-sidebar');
            if (sidebar && sidebar.classList.contains('open')) {
                window.closeSidebar();
            }
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const sidebar = document.querySelector('.dashboard-sidebar');
            if (sidebar && sidebar.classList.contains('open')) {
                window.closeSidebar();
            }
        }
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.tab-btn.active')?.classList.remove('active');
            btn.classList.add('active');
        });
    });

    document.querySelectorAll('.data-table th').forEach((th, index) => {
        if (th.textContent.trim() !== 'Actions') {
            th.style.cursor = 'pointer';
            th.addEventListener('click', () => {
                const table = th.closest('table');
                const tbody = table.tBodies[0];
                const rows = Array.from(tbody.rows);
                const asc = th.classList.contains('asc');

                rows.sort((a, b) => {
                    const aVal = a.cells[index].textContent.trim();
                    const bVal = b.cells[index].textContent.trim();
                    return asc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
                });

                rows.forEach(row => tbody.appendChild(row));
                document.querySelectorAll('th').forEach(t => t.classList.remove('asc', 'desc'));
                th.classList.add(asc ? 'desc' : 'asc');
            });
        }
    });

    const counters = document.querySelectorAll('.metric-number[data-counter]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.counter.replace(/,/g, ''));
                let current = 0;
                const increment = target / 100;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target.toLocaleString();
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString();
                    }
                }, 20);
                observer.unobserve(counter);
            }
        });
    });
    counters.forEach(c => observer.observe(c));
});

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabContainer = btn.closest('.projects-tabs');
        tabContainer.querySelector('.tab-btn.active')?.classList.remove('active');
        btn.classList.add('active');

        const targetId = btn.getAttribute('data-target');
        if (targetId) {
            const paneContainer = document.getElementById('projects-content');
            paneContainer.querySelector('.tab-pane.active')?.classList.remove('active');
            document.getElementById(targetId).classList.add('active');
        }
    });
});
