$(document).ready(function(){
    $('.tplksubmenu ul li').each(function(){
        var i = 0;
        var countsize = $(this).find("ul li").size();
        if(countsize > 0){
            i += 1;
            $(this).find("a:first").wrap("<div class='m-sub'></div>");
            $(this).find(".m-sub:first").append("<div class='button-submenu'></div>");
        }
        if(!$(this).hasClass("active")){
            $(this).find('ul:first').slideUp()
        }
        else{
            $(this).find('ul:first').slideDown()
        }
        $(this).find('.button-submenu').on('click', function(){
            if(!$(this).parents(".m-sub").parent("li").hasClass("active")){
                $(this).parents(".m-sub").parent("li").addClass("active");
                $(this).parents('.m-sub').siblings('ul').stop().slideDown()
            }
            else{
                $(this).parents(".m-sub").parent("li").removeClass("active");
                $(this).parents('.m-sub').siblings('ul').stop().slideUp();
            }
        })

    })
    // 
    $(".myCheckbox").click(function(){
        if(!$(this).hasClass("active")){
            $(this).addClass("active");
            $(this).find("input").prop('checked', true);
        }
        else{
            $(this).removeClass("active");
            $(this).find("input").prop('checked', false);
        }
    });
    //
    $(".itprodtool .tltitle").click(function(){
        if(!$(this).parents(".itprodtool").hasClass("active")){
            $(this).parents(".itprodtool").addClass("active");
            $(this).parents(".itprodtool").find(".tlconts").stop().slideDown();
            $(this).parents(".itprodtool").siblings().removeClass("active");
            $(this).parents(".itprodtool").siblings().find(".tlconts").stop().slideUp();
        }
        else{
            $(this).parents(".itprodtool").removeClass("active");
            $(this).parents(".itprodtool").find(".tlconts").stop().slideUp();
        }
    });
    // 
    $('.tooltips').tooltipster({	 
        theme: 'tooltipster-noir',	
        plugins: ['follower'] 
    });
    // 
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
    $(".slthumbnav").slick({
        slidesToShow:1,
        slidesToScroll:1,
        asNavFor:".slthumbnfor",
        arrows:false,
    });
    $(".slthumbnfor").slick({
        slidesToShow: 5,
        slidesToScroll:1,
        arrows: true,
        dots:false,
        asNavFor:".slthumbnav",
        focusOnSelect: true,
        responsive: [
            {
                breakpoint: 767,
                settings: {
                    slidesToShow : 4,
                }
            }
        ]
    }); 
    // 
    $(".mbsubstab li").click(function(){
        $(this).addClass("active");
        $(this).siblings().removeClass("active");
        let target = $(this).data("target");
        $(this).parents(".tpdetailmb").find(".itconttab[data-target="+target+"]").siblings().removeClass("active");
        $(this).parents(".tpdetailmb").find(".itconttab[data-target="+target+"]").addClass("active");
    });
    // 
    $(".mbsubstab .sttitle").click(function(){
        if(!$(this).parents(".mbsubstab").hasClass("active")){
            $(this).parents(".mbsubstab").addClass("active");
            $(this).parents(".mbsubstab").find(".stconts").stop().slideDown();
        }
        else{
            $(this).parents(".mbsubstab").removeClass("active");
            $(this).parents(".mbsubstab").find(".stconts").stop().slideUp();
        }
    });
    $(".mbsubstab ul li").click(function(e){
        var txt = $(this).find('a').text();
        $(".mbsubstab .sttitle").html(txt);
        $(this).parents(".mbsubstab").removeClass("active");
        $(this).parents(".mbsubstab").find(".stconts").stop().slideUp();
    });
})