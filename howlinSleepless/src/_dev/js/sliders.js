jQuery(document).ready(function ($) {
  var sliderArray = [];
  var swiperCount = 0;
  $('[data-builder-index] .swiper-wrapper').each(function () {
    var thisIndex = $(this).closest('[data-builder-index]').attr('data-builder-index');
    var thisParent = $(this).parent();
    if (thisParent.hasClass('homeMenu__sliderWrapper')) {
      var swiperData = {
        slidesPerView: 1,
        spaceBetween: 20,
        freeMode: {
          enabled: true,
          sticky: true,
        },
        mousewheel: {
          enabled: true,
          forceToAxis: true,
        },
        loop: false,
        initialSlide: 1,
        breakpoints: {
          1000: {
            slidesPerView: 2,
            spaceBetween: 80,
          },
        },
      };
      sliderArray[swiperCount] = new Swiper(
        '[data-builder-index="' + thisIndex + '"] .homeMenu__sliderWrapper',
        swiperData
      );
      swiperCount++;
    } else if (thisParent.hasClass('homeCrew__sliderContainer')) {
      var swiperData = {
        slidesPerView: 1,
        loop: true,
        autoplay: {
          delay: 5000,
        },
        navigation: {
          nextEl: '.homeCrew__sliderNext',
          prevEl: '.homeCrew__sliderPrevious',
        },
      };
      sliderArray[swiperCount] = new Swiper(
        '[data-builder-index="' + thisIndex + '"] .homeCrew__sliderContainer',
        swiperData
      );
      swiperCount++;
    } else if (thisParent.hasClass('homePress__sliderWrapper')) {
      var swiperData = {
        slidesPerView: 1,
        spaceBetween: 40,
        loop: true,
        allowTouchMove: false,
        speed: 5000,
        autoplay: {
          delay: 0,
          disableOnInteraction: false
        },
        freeMode: {
          enabled: true,
          sticky: true,
        },
        mousewheel: {
          enabled: true,
          forceToAxis: true,
        },
        breakpoints: {
          1000: {
            slidesPerView: 4,
            spaceBetween: 60,
          },
        },
      };
      sliderArray[swiperCount] = new Swiper(
        '[data-builder-index="' + thisIndex + '"] .homePress__sliderWrapper',
        swiperData
      );
      swiperCount++;
    } else if (thisParent.hasClass('pageLocation__sliderWrapper')) {
      var swiperData = {
        slidesPerView: 1,
        loop: true,
        autoplay: {
          delay: 5000,
        },
        freeMode: {
          enabled: true,
          sticky: true,
        },
        mousewheel: {
          enabled: true,
          forceToAxis: true,
        }
      };
      sliderArray[swiperCount] = new Swiper(
        '[data-builder-index="' + thisIndex + '"] .pageLocation__sliderWrapper',
        swiperData
      );
      swiperCount++;
    } else if (thisParent.hasClass('mediaScroll__sliderWrapper')) {
      var swiperData = {
        slidesPerView: 3,
        spaceBetween: 40,
        freeMode: true,
        loop: true,
        allowTouchMove: false,
        speed: 6000,
        autoplay: {
          delay: 0,
          disableOnInteraction: false
        },
        breakpoints: {
          1000: {
            slidesPerView: 6,
            spaceBetween: 60
          },
        },
      };
      sliderArray[swiperCount] = new Swiper(
        '[data-builder-index="' + thisIndex + '"] .mediaScroll__sliderWrapper',
        swiperData
      );
      swiperCount++;
    }
  });
});
