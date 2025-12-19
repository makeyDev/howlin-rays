jQuery( document ).ready( function( $ ) {  

 /******************************************
    Header Search
  ******************************************/

  // Show desktop search on click and focus on input
  $( '.icon--search' ).on( 'click', function( e ) {
    e.preventDefault();

    $( '.desktop-search' ).fadeIn( 'fast', '', function(){
      $( 'body' ).addClass( 'search-open' );
      $( '.desktop-search input' ).focus();
    } );
    
  } );

  // Close desktop search if click outside
  $( 'body' ).on( 'click', function( e ) {
    var desktopSearch = $( '.desktop-search' );

    if ( ! desktopSearch.is( e.target ) && desktopSearch.has( e.target ).length === 0 && $( 'body' ).hasClass( 'search-open' ) ) {
      desktopSearch.fadeOut( 'fast', '', function(){
        $( 'body' ).removeClass( 'search-open' );
        $( '.icon--search' ).focus();
      } );
    }
  } );


  /******************************************
    Mobile Menu
  ******************************************/

  // Trigger mobile menu display
  $( '.header__mobile-trigger button' ).on( 'click', function(){
    $( this ).toggleClass( 'is-active' );

    $( '.mobile-menu' ).fadeToggle( 'fast', '', function(){
      $( 'html' ).toggleClass( 'mobile-menu-open' );
    } );
  } )


  /******************************************
    Modals
  ******************************************/

  // Launch the modal
  $( '.btn--modal' ).on( 'click', function( e ) {
    e.preventDefault();
    var modalID = '#' + $( this ).attr( 'data-modal' );

    if ( $( this )[0].hasAttribute( 'data-video-yt' ) ) {
      var videoID = $( this ).attr( 'data-video-yt' );
      $( modalID ).find( '.modal__inner' ).append( '<div class="iframe-wrap"><iframe width="560" height="315" src="https://www.youtube.com/embed/'+videoID+'" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>' ); 
    }

    if ( $( this )[0].hasAttribute( 'data-video-vimeo' ) ) {
      var videoID = $( this ).attr( 'data-video-vimeo' );
      $( modalID ).find( '.modal__inner' ).append( '<div class="iframe-wrap"><iframe width="560" height="315" src="https://player.vimeo.com/video/'+videoID+'"  frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen allowfullscreen></iframe></div>' ); 
    }

    $( modalID ).fadeIn( 'fast' );

  } );

  // Close the modal
  $( '.modal--close, .modal__bg' ).on( 'click', function( e ) {
    closeModal( $( this ) );
  } );

});

function closeModal( object ) {
  object.closest( '.modal' ).fadeOut( 'fast', function(){
    $( '.modal__inner .iframe-wrap' ).remove();
  } );
}