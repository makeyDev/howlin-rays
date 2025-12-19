jQuery(document).ready(function ($) {
  // Update offset on scroll
  var lastScrollTop = $(window).scrollTop();
  $(window).on('scroll resize', function () {
    if ($(window).scrollTop() > 40) {
      closeAlertBar(false);
      $('body').addClass('body--scrolled');
    } else {
      openAlertBar();
      $('body').removeClass('body--scrolled');
    }

    if ($(window).scrollTop() > lastScrollTop) {
      $('body').removeClass('body--scrolledUp');
    } else {
      if ($(window).scrollTop() > 40) {
        $('body').addClass('body--scrolledUp');
      }
      else{
        $('body').removeClass('body--scrolledUp');
      }
    }
    lastScrollTop = $(window).scrollTop();
  });
  //bind close button to close bar
  $('.adBar__close').on('click', function () {
    closeAlertBar(true);
  });
  //if argument is true ad class to mark the bar closed by user
  function closeAlertBar(addClass) {
    if (addClass === true) {
      $('.adBar').addClass('adBar--closed');
    }
    $('#main').attr('style', 'padding-top:0px;');
    $('.adBar').slideUp();
  }
  //if bar was not closed by user open bar back up
  function openAlertBar() {
    if (!$('.adBar').hasClass('adBar--closed')) {
      $('.adBar').slideDown();
      $('#main').attr('style', 'padding-top:37px;');
    }
  }

  function initHeaderAnimation() {
    var outlineTarget = $('.deskHeader__logo--outline');
    var filledTarget = $('.deskHeader__logo--filled');

    if ($('.mobHeader').is(':visible')) {
      outlineTarget = $('.mobHeader__logo--outline');
      filledTarget = $('.mobHeader__logo--filled');
    }

    var firstFlickerOn = setTimeout(function () {
      outlineTarget.attr('style', 'opacity:1;');
    }, 500);
    var firstFlickerOff = setTimeout(function () {
      outlineTarget.attr('style', 'opacity:0;');
    }, 600);

    var secondFlickerOn = setTimeout(function () {
      outlineTarget.attr('style', 'opacity:1;');
    }, 1000);
    var secondFlickerOff = setTimeout(function () {
      outlineTarget.attr('style', 'opacity:0;');
    }, 1100);

    var thirdFlickerOn = setTimeout(function () {
      outlineTarget.attr('style', 'opacity:1;');
    }, 1300);
    var thirdFlickerOff = setTimeout(function () {
      outlineTarget.attr('style', 'opacity:0;');
    }, 1400);

    var FourthFlickerOn = setTimeout(function () {
      outlineTarget.attr('style', 'opacity:1;');
    }, 2000);

    var whiteFadein = setTimeout(function () {
      filledTarget.fadeIn(1000);
      outlineTarget.fadeOut(1000);
    }, 2000);
  }
  initHeaderAnimation();

  var mobNavOpen = false;
  $('.mobHeader__burgerButton').on('click', function () {
    var heightOffset = 70;

    if ($('.body--scrolled').length == 0) {
      heightOffset += 37;
    }

    $('.mobNav__decorationWrapper').css('height', 'calc(100vh - ' + heightOffset + 'px - 100%)');
    $('.mobNav').css('height', 'calc(100vh - ' + heightOffset + 'px)');

    if (mobNavOpen == true) {
      $('.mobNav').fadeOut();
      $('.mobHeader__burger').attr(
        'src',
        'https://cdn.shopify.com/s/files/1/0105/5444/1779/files/burger.png?v=1719249641'
      );
      $('html').removeClass('no-scroll');
      mobNavOpen = false;
    } else {
      $('.mobNav').fadeIn();
      $('.mobHeader__burger').attr(
        'src',
        'https://cdn.shopify.com/s/files/1/0105/5444/1779/files/burger_19623872-35d2-4b96-9bb0-f48fbadc4a0d.png?v=1719251198'
      );
      $('html').addClass('no-scroll');
      mobNavOpen = true;
    }
  });

  $('.mobNav__accordionButton').on('click', function () {
    var accordion = $(this).parent();
    if (accordion.find('.mobNav__accordionDrawer').is(':visible')) {
      accordion.removeClass('mobNav__accordion--open');
      accordion.find('.mobNav__accordionDrawer').slideUp();
    } else {
      $('.mobNav__accordion--open').find('.mobNav__accordionDrawer').slideUp();
      $('.mobNav__accordion--open').removeClass('mobNav__accordion--open');
      accordion.addClass('mobNav__accordion--open');
      accordion.find('.mobNav__accordionDrawer').slideDown();
    }
  });

  $('.mobFooter__accordionButton').on('click', function () {
    var accordion = $(this).parent();
    if (accordion.find('.mobFooter__accordionDrawer').is(':visible')) {
      accordion.removeClass('mobFooter__accordion--open');
      accordion.find('.mobFooter__accordionDrawer').slideUp();
    } else {
      $('.mobFooter__accordion--open').find('.mobFooter__accordionDrawer').slideUp();
      $('.mobFooter__accordion--open').removeClass('mobFooter__accordion--open');
      accordion.addClass('mobFooter__accordion--open');
      accordion.find('.mobFooter__accordionDrawer').slideDown();
    }
  });
});
