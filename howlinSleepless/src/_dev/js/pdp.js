jQuery(document).ready(function ($) {
  var productThumbSwiperData = {
    slidesPerView: 5,
    spaceBetween: 12,
    loop: false,
    slideToClickedSlide: true,
  };
  var productThumbSwiper = new Swiper('.product__thumbs', productThumbSwiperData);

  var productGallerySwiperData = {
    slidesPerView: 1,
    loop: true,
    thumbs: {
      swiper: productThumbSwiper,
    },
  };
  var productGallerySwiper = new Swiper('.product__gallery', productGallerySwiperData);

  var prodRecommendSliderData = {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: false,
    navigation: {
      nextEl: '.prodUpsell__sliderNext',
      prevEl: '.prodUpsell__sliderPrevious',
    },
    breakpoints: {
      1000: {
        slidesPerView: 4,
        spaceBetween: 10
      }
    }
  };
  var prodRecommendSlider = new Swiper('.prodUpsell__swiperWrapper', prodRecommendSliderData);


  $('.product__accordionTop').on('click', function () {
    var accordion = $(this).parent();
    var container = accordion.find('.product__accordionFrame');
    if (container.is(':visible')) {
      container.slideUp();
      accordion.removeClass('product__accordionContainer--active');
    } else {
      $('.product__accordionFrame').slideUp();
      $('.product__accordionContainer').removeClass('product__accordionContainer--active');
      container.slideDown();
      accordion.addClass('product__accordionContainer--active');
    }
  });

  $('.product__accordionTop').first().click();

  $('.product__shareButton').on('click', function () {
    var urlTarget = $('.product__shareUrl');
    urlTarget.select();
    document.execCommand('copy');
    $('.product__shareTitle').text('URL Copied!');
  });

  $('.product__optionButton').on('click', function () {
    var container = $(this).closest('.product__optionWrapper');
    var targetText = '[sm-rc-option3-selector]';
    if (container.hasClass('product__optionWrapper--1')) {
      targetText = '[sm-rc-option1-selector]';
    } else if (container.hasClass('product__optionWrapper--2')) {
      targetText = '[sm-rc-option2-selector]';
    }
    var optionValue = $(this).attr('data-name');
    $(targetText).val(optionValue).change();

    container.find('.product__optionButton').removeClass('product__optionButton--active');
    $(this).addClass('product__optionButton--active');
  });

  $('.product__quantityMinus').on('click', function () {
    console.log('subtract quantity');
    var qty = $('.product__quantityDisplay').attr('data-quantity') * 1;
    if (qty > 1) {
      qty -= 1;
    }
    $('.sm-rc-widget [sm-rc-quantity-selector]').val(qty).change();
    //$('.product__quantityDisplay').attr('data-quantity', qty);
    //$('.product__quantityDisplay').text(qty);
  });

  $('.product__quantityPlus').on('click', function () {
    console.log('add quantity');
    var qty = $('.product__quantityDisplay').attr('data-quantity') * 1;
    qty += 1;
    $('.sm-rc-widget [sm-rc-quantity-selector]').val(qty).change();
    //$('.product__quantityDisplay').attr('data-quantity', qty);
    //$('.product__quantityDisplay').text(qty);
  });

  $('.sm-rc-widget [sm-rc-quantity-selector]').on('change', function () {
    var newVal = $(this).val();
    $('.product__quantityDisplay').attr('data-quantity', newVal).text(newVal);
  });
});
