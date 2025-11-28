// Initialize Icons
lucide.createIcons();

// Mobile Menu Toggle
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

document.getElementById('mobile-menu-btn').addEventListener('click', toggleMenu);

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-md');
        navbar.classList.replace('bg-transparent', 'bg-white/95');
    } else {
        navbar.classList.remove('shadow-md');
    }
});

// --- FILTER, SEARCH, & PAGINATION LOGIC ---
        const ITEMS_PER_PAGE = 8;
        let currentPage = 1;
        
        const menuItems = Array.from(document.querySelectorAll('.menu-item'));
        const filterButtons = document.querySelectorAll('.filter-btn');
        const searchInput = document.getElementById('search-input');
        const prevPageBtn = document.getElementById('prev-page-btn');
        const nextPageBtn = document.getElementById('next-page-btn');
        const pageInfoSpan = document.getElementById('page-info');
        const noResultsDiv = document.getElementById('no-results');
        const paginationControls = document.getElementById('pagination-controls');
        
        let currentFilter = 'all'; 

        // Fungsi untuk merender kontrol paginasi
        function renderPaginationControls(totalPages, filteredItemsLength) {
            if (filteredItemsLength <= ITEMS_PER_PAGE) {
                paginationControls.classList.add('hidden');
                return;
            }
            
            paginationControls.classList.remove('hidden');

            // Update info halaman
            pageInfoSpan.textContent = `Halaman ${currentPage} dari ${totalPages}`;

            // Nonaktifkan/aktifkan tombol
            prevPageBtn.disabled = (currentPage === 1);
            nextPageBtn.disabled = (currentPage === totalPages);
        }

        // Fungsi utama untuk filter, search, dan paginasi
        function renderMenu() {
            const searchTerm = searchInput.value.toLowerCase().trim();

            // 1. Filter dan Search Item
            const filteredItems = menuItems.filter(item => {
                const itemCategory = item.getAttribute('data-category');
                const itemText = item.textContent.toLowerCase(); 
                
                const categoryMatch = (currentFilter === 'all' || itemCategory === currentFilter);
                const searchMatch = itemText.includes(searchTerm);
                
                return categoryMatch && searchMatch;
            });

            const totalItems = filteredItems.length;
            const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

            // 2. Adjust current page if necessary (e.g., if filtering makes the current page invalid)
            if (currentPage > totalPages && totalPages > 0) {
                currentPage = totalPages;
            } else if (totalPages === 0) {
                currentPage = 1;
            }
            
            // 3. Tentukan slice untuk halaman saat ini
            const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
            const endIndex = startIndex + ITEMS_PER_PAGE;

            // 4. Update tampilan item
            menuItems.forEach(item => {
                item.classList.add('transition-all', 'duration-500', 'ease-in-out');
                item.classList.add('hidden'); // Sembunyikan semua secara default
                item.classList.remove('opacity-100', 'scale-100');
                item.classList.add('opacity-0', 'scale-90');
            });
            
            if (totalItems === 0) {
                noResultsDiv.classList.remove('hidden');
            } else {
                noResultsDiv.classList.add('hidden');

                const itemsToShow = filteredItems.slice(startIndex, endIndex);

                itemsToShow.forEach((item, index) => {
                    // Animasi tunda agar terlihat lebih baik saat pindah halaman
                    setTimeout(() => {
                        item.classList.remove('hidden');
                        item.classList.remove('opacity-0', 'scale-90');
                        item.classList.add('opacity-100', 'scale-100');
                    }, index * 50); // Delay 50ms per item
                });
            }

            // 5. Render kontrol paginasi
            renderPaginationControls(totalPages, totalItems);
            
            // 6. Scroll ke atas setelah render
            document.getElementById('menu-content').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }


        // Event Listeners untuk Tombol Filter
        filterButtons.forEach(button => {
            // Initial styling based on 'active-filter' class
            if (button.classList.contains('active-filter')) {
                button.classList.add('bg-primary', 'text-white');
            } else {
                button.classList.add('bg-gray-100', 'text-gray-600', 'hover:bg-primary/10', 'hover:text-primary');
            }

            button.addEventListener('click', () => {
                const filterValue = button.getAttribute('data-filter');
                currentFilter = filterValue; // Update filter yang aktif
                currentPage = 1; // Reset halaman ke 1
                
                // Update active button styles
                filterButtons.forEach(btn => {
                    btn.classList.remove('active-filter', 'bg-primary', 'text-white');
                    btn.classList.add('bg-gray-100', 'text-gray-600', 'hover:bg-primary/10', 'hover:text-primary');
                });
                button.classList.add('active-filter', 'bg-primary', 'text-white');
                button.classList.remove('bg-gray-100', 'text-gray-600', 'hover:bg-primary/10', 'hover:text-primary');

                renderMenu(); // Panggil fungsi render
            });
        });
        
        // Event Listener untuk Kolom Pencarian
        searchInput.addEventListener('input', () => {
            currentPage = 1; // Reset halaman ke 1
            renderMenu();
        });

        // Event Listeners untuk Paginasi
        prevPageBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderMenu();
            }
        });

        nextPageBtn.addEventListener('click', () => {
            // Kita tidak perlu memeriksa batas atas di sini, cukup biarkan renderMenu yang menanganinya
            currentPage++;
            renderMenu();
        });

        // Panggil fungsi display awal
        renderMenu();