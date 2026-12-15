$(document).ready(function(){
    $('.slorther').slick({
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1000,
        arrows: true,
        dots: false,
        slidesToShow : 3,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow : 2,
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow : 1,
                }
            }
        ]
    }); 
    $('.slorther').each(function(){
        var that = $(this);
        $(window).on("load resize scroll",function(){
            var inheght = that.find('.thumb').innerHeight();
            var intop = inheght / 2 - 20 ;
            that.find(".slick-arrow").css({
                "top": intop,
                "transform" : "initial"
            })
        });
    })
    // 
    $('.sldetailmm').slick({
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1000,
        arrows: true,
        dots: false,
        slidesToShow : 1,
    }); 
    
})