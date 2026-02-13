 (function() {
      // reasons array
      const reasons = [
        "ស្នាមញញឹមដ៏ស្រស់ស្អាតរបស់អូន បំភ្លឺបេះដូងបងគ្រប់ពេល",
        "សម្លេងសើចរបស់អូន ពេលសើចនឹងកំប្លែងល្ងង់ៗរបស់បង ធ្វើឲ្យពិភពលោកបងភ្លឺថ្លា",
        "ចិត្តល្អ និងភាពទន់ភ្លន់របស់អូន ជាអំណោយដ៏មានតម្លៃ",
        "អូនតែងតែយល់អារម្មណ៍បង ទោះមិនចាំបាច់និយាយពាក្យណាមួយ",
        "ពន្លឺភ្លឺចាំងក្នុងភ្នែកអូន ធ្វើឲ្យបងលង់ស្នេហ៍រាល់ថ្ងៃ",
        "អោបដ៏កក់ក្តៅរបស់អូន គឺជាទីជំរកដ៏សុខសាន្តរបស់បង",
        "ភាពខិតខំ និងចិត្តស្រឡាញ់របស់អូនចំពោះអ្វីៗទាំងអស់ បំផុសបំផុលបង",
        "អូនធ្វើឲ្យថ្ងៃធម្មតា ក្លាយជាថ្ងៃពិសេស",
        "ភាពក្លាហាន និងកម្លាំងចិត្តរបស់អូន បង្កើនភាពរឹងមាំឲ្យបង",
        "របៀបដែលអូនហៅឈ្មោះបង ធ្វើឲ្យបេះដូងបងញញឹម",
        "ទម្លាប់តូចៗគួរឱ្យស្រឡាញ់របស់អូន ធ្វើឲ្យបងញញឹមរាល់ថ្ងៃ",
        "អូនតែងតែស្ថិតនៅក្បែរបង មិនថាពេលល្អ ឬពេលលំបាក",
        "អូនយល់បងដោយមិនចាំបាច់មានពាក្យណាមួយ",
        "ចិត្តស្រឡាញ់ការផ្សងព្រេងរបស់អូន ធ្វើឲ្យជីវិតមានរសជាតិ",
        "អូនធ្វើឲ្យគ្រប់កន្លែងភ្លឺចាំង ពេលអូនបង្ហាញខ្លួន",
        "សម្លេងសើចដ៏គួរឱ្យស្រឡាញ់របស់អូន ជាសំឡេងដែលបងចង់ស្តាប់ជានិច្ច",
        "អូនគឺជាមិត្តល្អបំផុត និងស្នេហាដ៏មានតម្លៃរបស់បង",
        "អូនគាំទ្រសុបិន្តបង ហើយជំរុញឲ្យបងឈានទៅមុខ",
        "ព្រលឹងដ៏ស្រស់ស្អាតរបស់អូន ធ្វើឲ្យបងមានសេចក្តីសុខ",
        "គ្រប់យ៉ាងអំពីអូន គឺជាហេតុផលដែលបងស្រឡាញ់អូន"
      ];

      // floating hearts enhanced (random stars + hearts)
      function createFloatingHearts(count = 40) {
        const bg = document.getElementById('heartBackground');
        if (!bg) return;
        bg.innerHTML = '';
        for (let i = 0; i < count; i++) {
          const isHeart = Math.random() > 0.2;
          const heart = document.createElement('i');
          heart.className = isHeart ? 'fas fa-heart float-heart' : 'fas fa-star float-heart';
          const size = Math.floor(Math.random() * 30 + 12);
          const left = Math.random() * 100;
          const animDuration = Math.random() * 18 + 12;
          const delay = Math.random() * 10;
          const hue = Math.floor(Math.random() * 30 + 330);
          const color = `hsl(${hue}, 80%, 75%)`;
          heart.style.fontSize = size + 'px';
          heart.style.left = left + '%';
          heart.style.animationDuration = animDuration + 's';
          heart.style.animationDelay = delay + 's';
          heart.style.color = color;
          bg.appendChild(heart);
        }
      }

      // sparkle effect on button clicks
      function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-effect';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 500);
      }

      // random reason with animation
      const reasonSpan = document.getElementById('reasonSpan');
      const newReasonBtn = document.getElementById('newReasonBtn');
      if (newReasonBtn && reasonSpan) {
        newReasonBtn.addEventListener('click', function(e) {
          const randomIndex = Math.floor(Math.random() * reasons.length);
          reasonSpan.textContent = reasons[randomIndex];
          reasonSpan.style.animation = 'none';
          reasonSpan.offsetHeight;
          reasonSpan.style.animation = 'softPulse 0.3s';
          createSparkle(e.clientX, e.clientY);
        });
      }

      // year
      document.getElementById('currentYear').textContent = new Date().getFullYear();

      // editable names
      const girlfriendField = document.getElementById('girlfriendName');
      const yourNameField = document.getElementById('yourName');
      function handleBlur(e) {
        const field = e.target;
        if (field.innerText.trim() === '') {
          if (field.id === 'girlfriendName') field.innerText = 'My Love';
          else if (field.id === 'yourName') field.innerText = 'Your Secret Valentine';
        }
      }
      [girlfriendField, yourNameField].forEach(f => {
        if (f) {
          f.addEventListener('blur', handleBlur);
          f.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); f.blur(); } });
        }
      });

      // modals logic
      const roseModal = document.getElementById('roseModal');
      const surpriseBtn = document.getElementById('surpriseRoseBtn');
      const closeRoseBtn = document.getElementById('closeRoseModalBtn');
      surpriseBtn.addEventListener('click', (e) => { roseModal.classList.add('active'); createSparkle(e.clientX, e.clientY); });
      closeRoseBtn.addEventListener('click', () => roseModal.classList.remove('active'));
      roseModal.addEventListener('click', (e) => { if (e.target === roseModal) roseModal.classList.remove('active'); });

      const memoriesModal = document.getElementById('memoriesModal');
      const memoriesBtn = document.getElementById('memoriesBtn');
      const closeMemoriesBtn = document.getElementById('closeMemoriesModalBtn');
      memoriesBtn.addEventListener('click', (e) => { memoriesModal.classList.add('active'); createSparkle(e.clientX, e.clientY); });
      closeMemoriesBtn.addEventListener('click', () => memoriesModal.classList.remove('active'));
      memoriesModal.addEventListener('click', (e) => { if (e.target === memoriesModal) memoriesModal.classList.remove('active'); });

      const imageModal = document.getElementById('imageViewModal');
      const closeImageBtn = document.getElementById('closeImageViewBtn');
      const modalImage = document.getElementById('modalImage');
      const modalLabel = document.getElementById('modalImageLabel');
      const modalDesc = document.getElementById('modalImageDesc');
      closeImageBtn.addEventListener('click', () => imageModal.classList.remove('active'));
      imageModal.addEventListener('click', (e) => { if (e.target === imageModal) imageModal.classList.remove('active'); });

      // memory items click (open image)
      const memoryItems = document.querySelectorAll('.memory-item');
      memoryItems.forEach(item => {
        item.addEventListener('click', (e) => {
          if (e.target.closest('.upload-photo-btn')) return;
          const img = item.querySelector('.memory-thumb');
          const label = item.dataset.label;
          const desc = item.dataset.desc;
          if (img && img.src) {
            modalImage.src = img.src;
            modalImage.alt = label;
            modalLabel.textContent = label;
            modalDesc.textContent = desc || '💖';
            imageModal.classList.add('active');
          }
        });
      });

      // photo upload
      const fileInput = document.getElementById('memoryImageUpload');
      let currentMemoryItem = null;
      document.querySelectorAll('.upload-photo-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          currentMemoryItem = e.target.closest('.memory-item');
          if (currentMemoryItem) fileInput.click();
        });
      });
      fileInput.addEventListener('change', function(e) {
        if (!currentMemoryItem) return;
        const file = e.target.files[0];
        if (file) {
          const blobUrl = URL.createObjectURL(file);
          const thumbImg = currentMemoryItem.querySelector('.memory-thumb');
          if (thumbImg) {
            if (thumbImg.src.startsWith('blob:')) URL.revokeObjectURL(thumbImg.src);
            thumbImg.src = blobUrl;
          }
          const uploadBtn = currentMemoryItem.querySelector('.upload-photo-btn');
          uploadBtn.innerHTML = '<i class="fas fa-check"></i> done';
          setTimeout(() => { uploadBtn.innerHTML = '<i class="fas fa-upload"></i> change'; }, 1500);
        }
        fileInput.value = '';
        currentMemoryItem = null;
      });

      // ESC key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          [roseModal, memoriesModal, imageModal].forEach(m => m.classList.remove('active'));
        }
      });

      createFloatingHearts(40);

      // Loading screen logic
      window.addEventListener('load', function() {
        setTimeout(function() {
          const overlay = document.getElementById('loadingOverlay');
          const mainContent = document.getElementById('mainContent');
          
          overlay.style.display = 'none';
          mainContent.classList.remove('hidden');
          mainContent.classList.add('show');
        }, 2000); // Show loader for 2 seconds minimum
      });
    })();