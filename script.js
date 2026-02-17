document.addEventListener('DOMContentLoaded', () => {
    const photoGrid = document.querySelector('.photo-grid');
    const photoViewer = document.querySelector('.photo-viewer');
    const viewerImage = photoViewer.querySelector('img');
    const closeBtn = photoViewer.querySelector('.close-btn');
    const timeElement = document.querySelector('.status-bar .time');

    // Generate random images
    const images = [];
    for (let i = 0; i < 30; i++) {
        // Using picsum.photos for placeholders
        // Adding a random seed to get different images
        images.push(`https://picsum.photos/500/500?random=${i}`);
    }

    // Render Grid
    images.forEach((src, index) => {
        const photoItem = document.createElement('div');
        photoItem.classList.add('photo-item');

        const img = document.createElement('img');
        img.src = src;
        img.alt = `Photo ${index + 1}`;
        img.loading = 'lazy'; // Lazy loading for performance

        photoItem.appendChild(img);
        photoGrid.appendChild(photoItem);

        // Open Viewer
        photoItem.addEventListener('click', () => {
            // Use a higher resolution for the viewer if possible, but for picsum we can just use the same URL or modify it
            // For simplicity, we use the same URL here or slightly modified for "high res" simulation if needed
            viewerImage.src = src;
            photoViewer.classList.add('active');
        });
    });

    // Close Viewer
    closeBtn.addEventListener('click', () => {
        photoViewer.classList.remove('active');
        setTimeout(() => {
            viewerImage.src = ''; // Clear source after transition
        }, 300);
    });

    // Close viewer on background click (optional but good UX)
    photoViewer.addEventListener('click', (e) => {
        if (e.target === photoViewer) {
            photoViewer.classList.remove('active');
        }
    });

    // Update Time
    function updateTime() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        timeElement.textContent = `${hours}:${minutes}`;
    }

    updateTime();
    setInterval(updateTime, 60000);

    // Tab Bar Logic (Visual only for now)
    const tabItems = document.querySelectorAll('.tab-item');
    tabItems.forEach(item => {
        item.addEventListener('click', () => {
            tabItems.forEach(tab => tab.classList.remove('active'));
            item.classList.add('active');
        });
    });
});
