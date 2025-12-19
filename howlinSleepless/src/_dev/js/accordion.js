jQuery( document ).ready( function( $ ) {
  // Simple accordion functionality
  $( '.accordion__group button' ).on( 'click', function( e ) {
    e.preventDefault(); 

    // If item clicked on is open, close it
    if ( $( this ).closest( '.accordion__group' ).hasClass( 'active' ) ) {
      $( this ).closest( '.accordion__group' ).removeClass( 'active' );
      $( this ).closest( '.accordion__group' ).find( '.accordion__copy' ).slideUp();
    } else {
      
      // Otherwise, close all others and open the one clicked on
      $( '.accordion__group' ).removeClass( 'active' );
      $( '.accordion__copy' ).slideUp();
  
      $( this ).closest( '.accordion__group' ).addClass( 'active' );
      $( this ).closest( '.accordion__group' ).find( '.accordion__copy' ).slideToggle();
    }
   
  } )
});