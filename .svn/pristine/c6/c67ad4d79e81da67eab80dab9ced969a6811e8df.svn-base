$(document).ready(function(){
    $('.slaboutbb').slick({
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1000,
        arrows: true,
        dots: false,
        slidesToShow : 3,
        responsive: [
            {
                breakpoint: 767,
                settings: {
                    slidesToShow : 2,
                }
            }
        ]
    });
    // 
    $('.menuTab a[href^="#"]').on('click', function(event) {
        var target = $( $(this).attr('href') );
        if( target.length ) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: target.offset().top - 150
        }, 1000);
        }
    });
    if ($('.gdmenutab').length) {
        $(".gdmenutab").mnfixed({
            break: 992,
            zindex: 110,
            top: 0
        });
    }
    $(window).scroll(function () {
        var scrollDistance = $(window).scrollTop();
        $(".hpaboutpg").each(function (i) {
            if ($(this).offset().top - 160 <= scrollDistance) {
                $(".menuTab ul li.current").removeClass("current");
                $(".menuTab ul li").eq(i).addClass("current");
            }
        });
    }).scroll();
})