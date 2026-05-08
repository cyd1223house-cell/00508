// Product Detail Gallery Logic
document.addEventListener('DOMContentLoaded', () => {
  const thumbnails = document.querySelectorAll('.thumbnail');
  const mainImage = document.querySelector('.main-image');

  if (thumbnails.length > 0 && mainImage) {
    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', function() {
        // Remove active class from all
        thumbnails.forEach(t => t.classList.remove('active'));
        // Add active class to clicked
        this.classList.add('active');
        // Update main image source
        mainImage.src = this.src;
      });
    });
  }

  // Size Selector Logic
  const sizeBtns = document.querySelectorAll('.size-btn');
  if (sizeBtns.length > 0) {
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        sizeBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }

  // Color Selector Logic
  const colorBtns = document.querySelectorAll('.color-btn');
  if (colorBtns.length > 0) {
    colorBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        colorBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }

  // Add to cart animation
  const addToCartBtn = document.querySelector('.btn-primary');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function() {
      const originalText = this.innerText;
      this.innerText = '已加入購物車!';
      this.style.backgroundColor = '#4CAF50';
      
      setTimeout(() => {
        this.innerText = originalText;
        this.style.backgroundColor = '';
      }, 2000);
    });
  }
});
