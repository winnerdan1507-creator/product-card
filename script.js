// Color swatch selection
    const swatches = document.querySelectorAll('.color-swatch');
    swatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        swatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
      });
    });

    // Add to cart interaction
    const addToCartBtn = document.getElementById('addToCart');
    addToCartBtn.addEventListener('click', () => {
      addToCartBtn.classList.add('success');
      
      setTimeout(() => {
        addToCartBtn.classList.remove('success');
      }, 2000);
    });