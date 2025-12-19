jQuery(document).ready(function ($) {
    function isEmpty( el ){
        return !$.trim(el.html())
    }
    if (isEmpty($('.colMain__paginationWrapper'))) {
        $('.colMain__paginationWrapper').hide();
    }

    $('.colMain__filter').on('change', function(){
        window.location = $(this).val();
    });

    $('.colMain__mobileFilterButton').on('click', function(){
        $('.colMain__filterBar').slideToggle();
    });
});