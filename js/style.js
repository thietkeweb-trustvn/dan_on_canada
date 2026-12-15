$(document).ready(function(){
    $('.datepicker').datepicker({
        changeMonth: true,
        changeYear: true,
        dateFormat: 'dd/mm/yy',
        yearRange: "1900:+200",
    });
    // 
    $(".menuTab .mc-menu").click(function(){
        if(!$(this).parents(".menuTab").hasClass("active")){
            $(this).parents(".menuTab").addClass("active");
            $(this).parent().find("ul").stop().slideDown();
        }
        else{
            $(this).parents(".menuTab").removeClass("active");
            $(this).parent().find("ul").stop().slideUp();
        }
    });
    // 
    $("#scroll_comment").click(function() {			
		$('html, body').animate({				
		scrollTop: $("#comments").offset().top-65	}, 1000);		
    });
    // 
    $("#contentComment").focus(function(){
        $(this).parents(".w_content").find(".content-info").stop().slideDown(700);
    });
    // 
    $("#btn-close").click(function(){
        $(this).parents(".w_content").find(".content-info").stop().slideUp(700);
    });
    // 
    $("#vnt-slide").slick({
		fade:true,
		autoplay:true,
        dots: false,
        arrows:false,
        autoplaySpeed: 5000,
        speed: 1000,
    });
    // 
    $(".tplanghead .lhtitle").click(function(){
        if(!$(this).parents(".tplanghead").hasClass("active")){
            $(this).parents(".tplanghead").addClass("active");
        }
        else{
            $(this).parents(".tplanghead").removeClass("active");
        }
    });
    // 
    $(".chosen-select").chosen({disable_search_threshold: 100});
    //
    var offsetheader = $('#vnt-header').innerHeight()
    $(window).on("scroll",function(){
        var header_offset = 1;
        if($(window).scrollTop()>offsetheader){
            $("#vnt-header:not(.notfix)").addClass("hdfixed");
        }
        if($(window).scrollTop() <= 1){
            $("#vnt-header").removeClass("hdfixed");
        }
    });
    var offsetTop = 0;
    $(window).scroll(function (e) {
        var offsetW = $(window).scrollTop();
        var offsetE = $(".vntheader").offset().top + 60;
        var heightPage = $("#vnt-container").innerHeight() - 120;
        if(offsetE < offsetW) {
            $("#vnt-header").addClass("active");
        } else {
            $("#vnt-header").removeClass("active");
        }
        if (offsetTop < offsetW) {
            $("#vnt-header").removeClass("effectActive");
        } else {
            $("#vnt-header").addClass("effectActive");
        }
        offsetTop = offsetW ;

    });
    // 
    $(".vntheader").mnfixed({
        break: 992,
        top: 0,
        zindex: 100,
    });
    $(".tpsearchhead .scicon").click(function(){
        if(!$(this).parents(".tpsearchhead").hasClass("active")){
            $(this).parents(".tpsearchhead").addClass("active");
        }
        else{
            $(this).parents(".tpsearchhead").removeClass("active");
        }
    });
    $(".scfindkey .fkinput").click(function(){
        if(!$(this).parents(".scfindkey").hasClass("active")){
            $(this).parents(".scfindkey").addClass("active");
        }
        else{
            $(this).parents(".scfindkey").removeClass("active");
        }
    });
    // 
    $(window).bind("click",function(e){
        var target=e.target;
        if(!$(target).parents(".tplanghead").hasClass("active")){
            $(".tplanghead").removeClass("active");
        }
        if(!$(target).parents(".tpsearchhead").hasClass("active")){
            $(".tpsearchhead").removeClass("active"); 
        }
    });
    // 
});