const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.arrow.left');
const nextBtn = document.querySelector('.arrow.right');

let currentIndex = 0;

function showTestimonial(index) {
  document.querySelector('.testimonial-slider').style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentIndex);
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
});

dots.forEach(dot => {
  dot.addEventListener('click', (e) => {
    currentIndex = parseInt(e.target.dataset.index);
    showTestimonial(currentIndex);
  });
});


document.addEventListener('DOMContentLoaded', function () {
      const brandCards = document.querySelectorAll('.brand-logo-card');

      brandCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
          this.style.transform = 'translateY(-8px) scale(1.05)';
        });

        card.addEventListener('mouseleave', function () {
          this.style.transform = 'translateY(0) scale(1)';
        });

        card.addEventListener('click', function () {
          const brandName = this.querySelector('.brand-name-primary').textContent;
         
        });
      });
    });


    

