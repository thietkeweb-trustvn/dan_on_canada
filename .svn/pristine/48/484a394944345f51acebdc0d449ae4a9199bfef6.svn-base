$(document).ready(function(){
    $('.slbannerhh').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows:true,
        dots: false,
        fade: true,
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1000, 

    });
    $('.slbannerhh').addClass("active");
    var __selector = $(".slbannerhh")
    if(__selector.find('.item[data-slick-index=0]').find(".ssvideo").size()> 0){
        __selector.find('.item[data-slick-index=0]').find(".ssvideo")[0].play();
        __selector.slick('slickPause');
        change_slide(__selector.find('.item[data-slick-index=0]').find(".ssvideo"),__selector);
    }
    $('.slbannerhh').on('afterChange', function(event, slick, currentSlide){
        $(".ssvideo").each(function (e) {
            $(this)[0].currentTime = 0;
            $(this)[0].pause();
        });
        $(this).slick('slickPlay');
        var __current = $(this).find('.item[data-slick-index='+currentSlide+']').find(".ssvideo");
        if(__current.size() > 0){
            __current[0].play();
            $(this).slick('slickPause');
            change_slide(__current , $(this));
        }
    });
    function change_slide(__this, banner) {
        if(__this[0].currentTime >= __this[0].duration){
            banner.slick('slickNext');
            banner.slick('slickPlay');
        }else{
            setTimeout(function () {
                change_slide(__this, banner);
            },100);
        }
    }
    // 
    $('.slsliderhh').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows:false,
        dots: true,
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1000, 
        fade: true
    });
    $('.slsliderhh').each(function(){
        var that = $(this);
        $(window).on("load resize scroll",function(){
            var inheght = that.find('.thumb').innerHeight();
            var intop = inheght - 50 ;
            that.find(".slick-dots").css({
                "top": intop,
                "bottom" : "unset"
            })
        });
    })
    // 
    $('.slcerticihh').slick({
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1000,
        arrows: true,
        dots: false,
        slidesToShow : 7,
        responsive: [
            {
                breakpoint: 1100,
                settings: {
                    slidesToShow : 6,
                }
            },
            {
                breakpoint: 991,
                settings: {
                    slidesToShow : 5,
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow : 3,
                }
            }
        ]
    }); 
    // 
    $('.slcataloghh').slick({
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
    $('.slcataloghh').each(function(){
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
    // vchangesize()
    // var sliderd = $(".skitter");
    // if (sliderd.length)
    // sliderd.skitter({
    //     navigation: true,
    //     dots: true,
    //     auto_play: true,
    //     stop_over: false,
    //     interval: 2500
    // });
});
// function vchangesize(){
//     $('.slbannervd').each(function(){
//         var that = $(this);
//         vinner = that.find('li img').innerHeight();
//         that.css({
//             "min-height": vinner,
//         })
//     })
// }