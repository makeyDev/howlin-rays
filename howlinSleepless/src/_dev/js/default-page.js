jQuery( document ).ready( function( $ ) {

    $('.pageContent__inner').find('iframe').each(function(){
        $(this).parent().addClass('iframeWrapper');
    });

    $('.accordionBox__question').on('click', function(){
        var _container = $(this).closest('.accordionBox');
        var _section = $(this).closest('[data-builder-index]');
        if (_container.hasClass('accordionBox--active')){
           _section.removeClass('accordionBox--active');
            _container.find('.accordionBox__body').slideUp();
        }
        else{
            _section.find('.accordionBox').removeClass('accordionBox--active');
            _section.find('.accordionBox__body').slideUp();

            _container.addClass('accordionBox--active');
            _container.find('.accordionBox__body').slideDown();
        }
    });

    $( '.mobAnchors__select' ).on( 'change', function() {
        var tagUrl = $( this ).val();
    
        $('html, body').animate({
            scrollTop: $(tagUrl).offset().top
        }, 500);
    } )

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
    
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});