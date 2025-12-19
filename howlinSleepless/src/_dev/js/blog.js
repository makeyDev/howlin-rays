jQuery( document ).ready( function( $ ) {
  // Make mobile category selector go to tag page
  $( '.blogContent__filter' ).on( 'change', function() {
    var tagUrl = $( this ).val();

    window.location = tagUrl;
  } )
});