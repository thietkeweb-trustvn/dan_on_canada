$(document).ready(function(){
    //
    $(function () {
        var $sl = $('.slesgindte');
        var SPEED = 0.6; // px mỗi frame

        $sl.slick({
            slidesToShow: 6,
            slidesToScroll: 1,
            autoplay: false,
            infinite: true,
            arrows: false,
            dots: false,
            draggable: false,
            swipe: false,
            touchMove: false,
            responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 4 } },
            { breakpoint: 768,  settings: { slidesToShow: 2 } }
            ]
        });

        var s = $sl.slick('getSlick');
        var track, start = 0, loopW = 0, progress = 0, paused = false;

        function measure() {
            track = $sl.find('.slick-track')[0]; // luôn lấy track mới nhất
            var w = s.slideWidth;
            start = -s.options.slidesToShow * w;
            loopW = s.slideCount * w;
            track.style.transition = 'none';
            render();
        }

        function render() {
            if (!track || !loopW) return;
            var x = start - progress * loopW; // progress từ 0 đến 1
            track.style.transform = 'translate3d(' + x + 'px,0,0)';
        }

        $sl.on('setPosition breakpoint reInit', function () {
            setTimeout(measure, 0); // đợi Slick tính xong rồi mới đo
        });
        measure();

        function tick() {
            if (!paused && loopW) {
            progress += SPEED / loopW;
            if (progress >= 1) progress -= 1;
            render();
            }
            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);

        $sl.on('mouseenter', function () { paused = true; })
            .on('mouseleave', function () { paused = false; });
    }); 
})
