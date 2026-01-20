
document.addEventListener('DOMContentLoaded', () => {

    const modal = document.getElementById('archive-modal');
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const closeBtn = document.querySelector('.close-modal-btn');
    const backdrop = document.querySelector('.modal-backdrop');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    // Magazine Cover Triggers
    const magazineCover = document.getElementById('magazine-cover-btn');
    const timelineStations = document.querySelectorAll('.station');

    let currentIndex = 0;

    // --- Core Functions ---

    function openModal(index = 0) {
        currentIndex = index;
        updateCarousel();
        modal.classList.add('open');
        // Add a slight delay to allow display change before transition starts if needed, or just CSS handles it
    }

    function closeModal() {
        modal.classList.remove('open');
    }

    function updateCarousel() {
        // Clamp
        if (currentIndex < 0) currentIndex = 0;
        if (currentIndex >= slides.length) currentIndex = slides.length - 1;

        // Slide
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Nav Buttons State
        prevBtn.style.opacity = currentIndex === 0 ? '0.2' : '1';
        nextBtn.style.opacity = currentIndex === slides.length - 1 ? '0.2' : '1';
        prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
        nextBtn.style.pointerEvents = currentIndex === slides.length - 1 ? 'none' : 'auto';

        // Timeline Sync
        timelineStations.forEach(st => st.classList.remove('active'));
        if (timelineStations[currentIndex]) {
            timelineStations[currentIndex].classList.add('active');
        }

        // Active Slide Class (for animations like stamps)
        slides.forEach(s => s.classList.remove('active'));
        slides[currentIndex].classList.add('active');
    }

    function moveNext() {
        if (currentIndex < slides.length - 1) {
            currentIndex++;
            updateCarousel();
        }
    }

    function movePrev() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    }

    // --- Interactions ---

    // Open
    magazineCover.addEventListener('click', () => openModal(0));

    // Timeline Click
    timelineStations.forEach(st => {
        st.addEventListener('click', () => {
            const idx = parseInt(st.getAttribute('data-index'));
            // If inside modal, just switch
            // If outside (if we had external timeline), open modal
            currentIndex = idx;
            updateCarousel();
        });
    });

    // Close
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);

    // Nav
    nextBtn.addEventListener('click', moveNext);
    prevBtn.addEventListener('click', movePrev);

    // Keys
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'ArrowRight') moveNext();
        if (e.key === 'ArrowLeft') movePrev();
        if (e.key === 'Escape') closeModal();
    });

});
