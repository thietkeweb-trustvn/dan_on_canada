$(document).ready(function(){
    $('.slorther').slick({
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1000,
        arrows: true,
        dots: false,
        slidesToShow : 4,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow : 3,
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow : 2,
                }
            }
        ]
    }); 
    //
    $(".slesgindta").slick({
        autoplay: true,
        autoplaySpeed: 3900,
        focusOnSelect: true,
        arrows: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        swipeToSlide: !0,
        useTransform: !1,
        pauseOnHover: !1,
        easing: "swing",
        speed: 1000,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    autoplay: false,
                    slidesToShow : 20000,
                    arrows: false,
                    touchMove: false,
                    infinite: false,
                }
            }
        ]
    });
    //
    $('.tpesgindam .iflink li a[href^="#"]').on('click', function(event) {
        var target = $( $(this).attr('href') );
        if( target.length ) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: target.offset().top - 102
        }, 700);
        }
    });
})
