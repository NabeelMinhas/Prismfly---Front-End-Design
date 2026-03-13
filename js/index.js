$(function () {
  var $carousel = $('.destination-carousel');
  var mobileBreakpoint = 768;

  function syncCarousel() {
    var isMobile = window.innerWidth < mobileBreakpoint;
    var isInitialized = $carousel.hasClass('slick-initialized');

    if (isMobile && !isInitialized) {
      $carousel.slick({
        arrows: false,
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        speed: 450,
        adaptiveHeight: false
      });
    }

    if (!isMobile && isInitialized) {
      $carousel.slick('unslick');
    }
  }

  syncCarousel();
  $(window).on('resize', syncCarousel);
});