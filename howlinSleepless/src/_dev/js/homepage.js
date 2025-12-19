jQuery(document).ready(function ($) {
  var timerOne;
  var timerTwo;

  var positionOne = 'transform: translateX(calc(-100% / 3));';
  var positionTwo = 'transform: translateX(calc((-100% / 3) * 2));';
  var animatingClass = 'homeMerch__marqueeSled--animating';

  function resetMarquee(marqueeElement) {
    var target = marqueeElement.find('.homeMerch__marqueeSled');
    target.removeClass(animatingClass);
    if (marqueeElement.attr('marquee-scroll') == 'right') {
      target.attr('style', positionOne);

      setTimeout(function () {
        target.addClass(animatingClass);
        target.attr('style', positionTwo);
      }, 10);
    } else {
      target.attr('style', positionTwo);

      setTimeout(function () {
        target.addClass(animatingClass);
        target.attr('style', positionOne);
      }, 10);
    }
  }

  $('[marquee-scroll]').each(function () {
    var targetHtml = $(this).find('.homeMerch__marqueeSled').html();
    $(this).find('.homeMerch__marqueeSled').append(targetHtml);
    $(this).find('.homeMerch__marqueeSled').append(targetHtml);
    $(this).find('.homeMerch__marqueeContent').first().addClass('homeMerch__marqueeContent--pre');
    $(this).find('.homeMerch__marqueeContent').last().addClass('homeMerch__marqueeContent--post');
  });

  setInterval(function () {
    console.log('resetMarquee Interval');
    $('[marquee-scroll]').each(function () {
      resetMarquee($(this));
    });
  }, 10000);
  $('[marquee-scroll]').each(function () {
    resetMarquee($(this));
  });
});
