// Sample Data
const artworks = [
    {
        id: 1,
        title: "Lukisan Abstrak Musim Semi",
        image: "https://source.unsplash.com/random/600x800/?abstract,painting",
        artist: {
            name: "Ani Wijaya",
            avatar: "https://randomuser.me/api/portraits/women/1.jpg",
            class: "Kelas 11 IPA 1",
            following: false
        },
        category: "art",
        date: "15 Juli 2023",
        description: "Lukisan ini menggambarkan keindahan musim semi dengan teknik cat air yang unik. Saya terinspirasi oleh perubahan warna alam saat musim semi tiba.",
        likes: 56,
        views: 245,
        comments: [
            {
                id: 1,
                author: "Bu Guru Seni",
                avatar: "https://randomuser.me/api/portraits/women/30.jpg",
                text: "Karya yang sangat ekspresif! Penggunaan warna sangat harmonis.",
                date: "2 hari lalu"
            },
            {
                id: 2,
                author: "Budi Kreatif",
                avatar: "https://randomuser.me/api/portraits/men/22.jpg",
                text: "Bagaimana teknik yang kamu gunakan untuk gradasi warna seperti itu?",
                date: "1 hari lalu"
            }
        ]
    },
    {
        id: 2,
        title: "Aplikasi Pembelajaran Matematika",
        image: "https://source.unsplash.com/random/600x800/?app,design",
        artist: {
            name: "Budi Santoso",
            avatar: "https://randomuser.me/api/portraits/men/1.jpg",
            class: "Kelas 12 IPS 2",
            following: false
        },
        category: "technology",
        date: "22 Juni 2023",
        description: "Aplikasi mobile untuk membantu siswa belajar matematika dengan cara yang menyenangkan. Dilengkapi dengan animasi interaktif dan latihan soal bertahap.",
        likes: 42,
        views: 189,
        comments: [
            {
                id: 1,
                author: "Pak Guru IT",
                avatar: "https://randomuser.me/api/portraits/men/40.jpg",
                text: "UI/UX-nya sangat user friendly untuk siswa SMP/SMA.",
                date: "1 minggu lalu"
            }
        ]
    },
    {
        id: 3,
        title: "Eksperimen Kimia Hijau",
        image: "https://source.unsplash.com/random/600x800/?science,experiment",
        artist: {
            name: "Citra Dewi",
            avatar: "https://randomuser.me/api/portraits/women/2.jpg",
            class: "Kelas 10 IPA 3",
            following: true
        },
        category: "science",
        date: "10 Mei 2023",
        description: "Penelitian tentang reaksi kimia menggunakan bahan-bahan alami yang ramah lingkungan. Kami menemukan cara baru untuk mengurangi penggunaan bahan kimia berbahaya.",
        likes: 78,
        views: 312,
        comments: []
    },
    {
        id: 4,
        title: "Kumpulan Puisi Modern",
        image: "https://source.unsplash.com/random/600x800/?poetry,book",
        artist: {
            name: "Doni Pratama",
            avatar: "https://randomuser.me/api/portraits/men/2.jpg",
            class: "Kelas 12 Bahasa",
            following: false
        },
        category: "literature",
        date: "5 April 2023",
        description: "Antologi puisi yang mengekspresikan perasaan generasi muda tentang identitas, cinta, dan masa depan. Setiap puisi dilengkapi ilustrasi digital.",
        likes: 34,
        views: 156,
        comments: [
            {
                id: 1,
                author: "Sastrawan Muda",
                avatar: "https://randomuser.me/api/portraits/men/33.jpg",
                text: "Puisi 'Ruang Kosong' sangat menyentuh!",
                date: "3 minggu lalu"
            },
            {
                id: 2,
                author: "Guru Bahasa",
                avatar: "https://randomuser.me/api/portraits/women/45.jpg",
                text: "Pemilihan diksi yang sangat matang untuk siswa SMA.",
                date: "2 minggu lalu"
            }
        ]
    },
    {
        id: 5,
        title: "Patung Kayu Tradisional",
        image: "https://source.unsplash.com/random/600x800/?sculpture,wood",
        artist: {
            name: "Eva Nurmalasari",
            avatar: "https://randomuser.me/api/portraits/women/3.jpg",
            class: "Kelas 11 IPA 2",
            following: false
        },
        category: "craft",
        date: "30 Maret 2023",
        description: "Patung yang terbuat dari kayu jati dengan teknik ukir tradisional. Menggambarkan dewi kesuburan dari budaya lokal dengan sentuhan modern.",
        likes: 63,
        views: 278,
        comments: []
    },
    {
        id: 6,
        title: "Fotografi Urban Jakarta",
        image: "https://source.unsplash.com/random/600x800/?jakarta,urban",
        artist: {
            name: "Fajar Setiawan",
            avatar: "https://randomuser.me/api/portraits/men/3.jpg",
            class: "Kelas 10 IPS 1",
            following: true
        },
        category: "photography",
        date: "18 Februari 2023",
        description: "Seri foto yang menangkap kontras kehidupan urban di Jakarta. Menggunakan teknik long exposure untuk menonjolkan dinamika kota.",
        likes: 92,
        views: 421,
        comments: []
    }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const loadingIndicator = document.getElementById('loading-indicator');
const uploadFab = document.getElementById('upload-fab');
const uploadModal = document.getElementById('upload-modal');
const detailModal = document.getElementById('detail-modal');
const uploadForm = document.getElementById('upload-form');
const uploadArea = document.getElementById('upload-area');
const artImageInput = document.getElementById('art-image');
const imagePreview = document.getElementById('image-preview');
const searchInput = document.querySelector('.search-input');
const searchResults = document.getElementById('search-results');
const filterButtons = document.querySelectorAll('.filter-btn');
const closeModalButtons = document.querySelectorAll('.close-modal');

// Current Filter
let currentFilter = 'all';
let isLoading = false;

// Initialize Gallery
function initGallery() {
    renderGallery(artworks);
    setupEventListeners();
}

// Render Gallery Items
function renderGallery(items) {
    galleryGrid.innerHTML = '';
    
    items.forEach(artwork => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-category', artwork.category);
        galleryItem.setAttribute('data-id', artwork.id);
        
        galleryItem.innerHTML = `
            <img src="${artwork.image}" alt="${artwork.title}">
            <div class="item-overlay">
                <button class="save-btn">
                    <i class="far fa-bookmark"></i> Simpan
                </button>
                <div class="item-actions">
                    <button class="action-btn view-btn">
                        <i class="fas fa-expand"></i>
                    </button>
                    <button class="action-btn share-btn">
                        <i class="fas fa-share-alt"></i>
                    </button>
                </div>
            </div>
            <div class="item-info">
                <div class="artist-info">
                    <img src="${artwork.artist.avatar}" alt="${artwork.artist.name}">
                    <span>${artwork.artist.name}</span>
                </div>
                <h3 class="item-title">${artwork.title}</h3>
                <p class="item-meta">${artwork.artist.class}</p>
                <div class="item-stats">
                    <span><i class="far fa-heart"></i> ${artwork.likes}</span>
                    <span><i class="far fa-eye"></i> ${artwork.views}</span>
                </div>
            </div>
        `;
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Filter Gallery Items
function filterGallery(filter) {
    currentFilter = filter;
    
    if (filter === 'all') {
        renderGallery(artworks);
    } else {
        const filteredArtworks = artworks.filter(artwork => artwork.category === filter);
        renderGallery(filteredArtworks);
    }
}

// Show Artwork Detail
function showArtworkDetail(id) {
    const artwork = artworks.find(item => item.id === id);
    if (!artwork) return;
    
    // Update modal content
    document.getElementById('detail-image').src = artwork.image;
    document.getElementById('artist-avatar').src = artwork.artist.avatar;
    document.getElementById('artist-name').textContent = artwork.artist.name;
    document.getElementById('artist-class').textContent = artwork.artist.class;
    document.getElementById('detail-title').textContent = artwork.title;
    document.getElementById('detail-category').textContent = artwork.category;
    document.getElementById('detail-date').textContent = artwork.date;
    document.getElementById('detail-description').textContent = artwork.description;
    document.getElementById('like-count').innerHTML = `<i class="far fa-heart"></i> ${artwork.likes}`;
    document.getElementById('view-count').innerHTML = `<i class="far fa-eye"></i> ${artwork.views + 1}`; // Increment view count
    
    // Update follow button
    const followBtn = document.getElementById('follow-btn');
    followBtn.textContent = artwork.artist.following ? 'Mengikuti' : 'Ikuti';
    followBtn.style.backgroundColor = artwork.artist.following ? 'var(--gray-light)' : 'var(--primary)';
    followBtn.style.color = artwork.artist.following ? 'var(--dark)' : 'var(--white)';
    
    // Render comments
    const commentsContainer = document.getElementById('comments-container');
    commentsContainer.innerHTML = '';
    
    if (artwork.comments.length === 0) {
        commentsContainer.innerHTML = '<p class="no-comments">Belum ada komentar</p>';
    } else {
        artwork.comments.forEach(comment => {
            const commentElement = document.createElement('div');
            commentElement.className = 'comment';
            commentElement.innerHTML = `
                <img src="${comment.avatar}" alt="${comment.author}" class="comment-avatar">
                <div class="comment-content">
                    <h4>${comment.author}</h4>
                    <p>${comment.text}</p>
                    <div class="comment-meta">
                        <span>${comment.date}</span>
                        <span>Suka</span>
                        <span>Balas</span>
                    </div>
                </div>
            `;
            commentsContainer.appendChild(commentElement);
        });
    }
    
    // Show modal
    detailModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Increment view count
    artwork.views += 1;
}

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterGallery(button.dataset.filter);
        });
    });
    
    // Gallery item clicks
    galleryGrid.addEventListener('click', (e) => {
        const galleryItem = e.target.closest('.gallery-item');
        const viewBtn = e.target.closest('.view-btn');
        const saveBtn = e.target.closest('.save-btn');
        const shareBtn = e.target.closest('.share-btn');
        
        if (galleryItem) {
            const artworkId = parseInt(galleryItem.dataset.id);
            showArtworkDetail(artworkId);
        }
        
        if (saveBtn) {
            e.preventDefault();
            saveBtn.innerHTML = '<i class="fas fa-check"></i> Tersimpan';
            saveBtn.style.backgroundColor = 'var(--dark)';
            
            setTimeout(() => {
                saveBtn.innerHTML = '<i class="far fa-bookmark"></i> Simpan';
                saveBtn.style.backgroundColor = '';
            }, 2000);
        }
        
        if (shareBtn) {
            e.preventDefault();
            alert('Fitur berbagi akan membuka pilihan platform sosial media');
        }
    });
    
    // Upload FAB
    uploadFab.addEventListener('click', () => {
        uploadModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Close modals
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            uploadModal.classList.remove('active');
            detailModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Click outside modal to close
    [uploadModal, detailModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Image upload
    uploadArea.addEventListener('click', () => {
        artImageInput.click();
    });
    
    artImageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                imagePreview.innerHTML = `<img src="${event.target.result}" alt="Preview">`;
                imagePreview.style.display = 'block';
                uploadArea.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Drag and drop for image upload
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';
        uploadArea.style.backgroundColor = 'rgba(108, 92, 231, 0.1)';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = 'var(--gray-light)';
        uploadArea.style.backgroundColor = '';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--gray-light)';
        uploadArea.style.backgroundColor = '';
        
        const file = e.dataTransfer.files[0];
        if (file && file.type.match('image.*')) {
            artImageInput.files = e.dataTransfer.files;
            const changeEvent = new Event('change');
            artImageInput.dispatchEvent(changeEvent);
        }
    });
    
    // Form submission
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('art-title').value;
        const category = document.getElementById('art-category').value;
        const description = document.getElementById('art-description').value;
        const imageFile = artImageInput.files[0];
        
        if (!title || !category || !imageFile) {
            alert('Harap isi semua field yang diperlukan');
            return;
        }
        
        // Simulate upload
        const reader = new FileReader();
        reader.onload = (event) => {
            // Create new artwork object
            const newArtwork = {
                id: artworks.length + 1,
                title: title,
                image: event.target.result,
                artist: {
                    name: "Anda",
                    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
                    class: "Kelas 12 IPA 1",
                    following: false
                },
                category: category,
                date: new Date().toLocaleDateString('id-ID', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                }),
                description: description,
                likes: 0,
                views: 0,
                comments: []
            };
            
            // Add to artworks array
            artworks.unshift(newArtwork);
            
            // Reset form
            uploadForm.reset();
            imagePreview.innerHTML = '';
            imagePreview.style.display = 'none';
            uploadArea.style.display = 'block';
            
            // Close modal
            uploadModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            
            // Refresh gallery
            filterGallery(currentFilter);
            
            // Show success message
            alert('Karya Anda berhasil diunggah!');
        };
        
        reader.readAsDataURL(imageFile);
    });
    
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        if (query.length > 0) {
            searchResults.style.display = 'block';
            
            // Filter artworks by title, artist name, or category
            const results = artworks.filter(artwork => 
                artwork.title.toLowerCase().includes(query) || 
                artwork.artist.name.toLowerCase().includes(query) || 
                artwork.category.toLowerCase().includes(query)
            );
            
            // Display results
            if (results.length > 0) {
                searchResults.innerHTML = results.map(artwork => `
                    <div class="search-result" data-id="${artwork.id}">
                        <img src="${artwork.image}" alt="${artwork.title}">
                        <div>
                            <h4>${artwork.title}</h4>
                            <p>Oleh ${artwork.artist.name}</p>
                        </div>
                    </div>
                `).join('');
            } else {
                searchResults.innerHTML = '<p class="no-results">Tidak ditemukan karya yang cocok</p>';
            }
        } else {
            searchResults.style.display = 'none';
            searchResults.innerHTML = '';
        }
    });
    
    // Click search result
    searchResults.addEventListener('click', (e) => {
        const resultItem = e.target.closest('.search-result');
        if (resultItem) {
            const artworkId = parseInt(resultItem.dataset.id);
            showArtworkDetail(artworkId);
            searchInput.value = '';
            searchResults.style.display = 'none';
        }
    });
    
    // Artwork detail interactions
    detailModal.addEventListener('click', (e) => {
        const likeBtn = e.target.closest('#like-btn');
        const followBtn = e.target.closest('#follow-btn');
        const downloadBtn = e.target.closest('#download-btn');
        const shareBtn = e.target.closest('#share-btn');
        const commentForm = e.target.closest('#comment-form');
        
        if (likeBtn) {
            const artworkId = parseInt(document.querySelector('.artwork-detail').dataset.id);
            const artwork = artworks.find(item => item.id === artworkId);
            
            if (artwork) {
                artwork.likes += 1;
                document.getElementById('like-count').innerHTML = `<i class="far fa-heart"></i> ${artwork.likes}`;
                likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
                likeBtn.style.color = 'var(--accent)';
            }
        }
        
        if (followBtn) {
            const artworkId = parseInt(document.querySelector('.artwork-detail').dataset.id);
            const artwork = artworks.find(item => item.id === artworkId);
            
            if (artwork) {
                artwork.artist.following = !artwork.artist.following;
                followBtn.textContent = artwork.artist.following ? 'Mengikuti' : 'Ikuti';
                followBtn.style.backgroundColor = artwork.artist.following ? 'var(--gray-light)' : 'var(--primary)';
                followBtn.style.color = artwork.artist.following ? 'var(--dark)' : 'var(--white)';
            }
        }
        
        if (downloadBtn) {
            alert('Fitur download akan membuka gambar dalam tab baru');
        }
        
        if (shareBtn) {
            alert('Fitur berbagi akan membuka pilihan platform sosial media');
        }
        
        if (commentForm) {
            e.preventDefault();
            const input = commentForm.querySelector('input');
            const commentText = input.value.trim();
            
            if (commentText) {
                const artworkId = parseInt(document.querySelector('.artwork-detail').dataset.id);
                const artwork = artworks.find(item => item.id === artworkId);
                
                if (artwork) {
                    const newComment = {
                        id: artwork.comments.length + 1,
                        author: "Anda",
                        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
                        text: commentText,
                        date: "Baru saja"
                    };
                    
                    artwork.comments.unshift(newComment);
                    showArtworkDetail(artworkId);
                    input.value = '';
                }
            }
        }
    });
    
    // Infinite scroll simulation
    window.addEventListener('scroll', () => {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        
        if (scrollTop + clientHeight >= scrollHeight - 100 && !isLoading) {
            loadMoreItems();
        }
    });
}

// Load more items (simulated)
function loadMoreItems() {
    isLoading = true;
    loadingIndicator.style.display = 'flex';
    
    // Simulate API call
    setTimeout(() => {
        // In a real app, you would fetch more data here
        console.log('Loading more items...');
        
        // For demo, just show loading indicator
        isLoading = false;
        loadingIndicator.style.display = 'none';
    }, 1500);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', initGallery);