
    $( document ).ready( function () {

      // Preloading 
      jQuery(window).on('load',function(){

                    
        jQuery("#loading .loading-center").fadeOut(500,function(){
        jQuery(this).parent().fadeOut(500,function()
                {
               //animation
                    var wow = new WOW(
                        {
                            animateClass: 'animated',
                             offset:       50,
                        
                        }
                    );
                    wow.init();
        
                    jQuery("body").css("overflow-y","auto");
                    jQuery(this).remove();
         
        });


});
});


//sticky navbar : 

    var navbar = document.getElementById("navbar");
    var sticky = navbar.offsetTop;
$( window ).scroll(function(){
    if (window.pageYOffset > sticky) {
                    navbar.classList.add("sticky")
                } else {
                    navbar.classList.remove("sticky");
                }
} );


    $('.sauid-bg,.tabs-bg,.B-now,.margin-top').css('marginTop',""+$("nav.navbar#navbar").outerHeight(true)+"px");

     //syn navbar links with section  when scrolling add active class to link 
    $(window).scroll(function(){
        $(".A-active").each(function(){
        
            if($(window).scrollTop() > $(this) .offset().top-1)
                {
                        console.log($(this).attr("id"));
                    //    console.log ($('.menu li a').data("scroll"))
                        var partId ="#"+$(this).attr("id");
                        $('.menu li a').removeClass("active");
                        $('.menu li a[data-scroll="'+ partId +'"]').addClass("active");  
    
                }
                });
    });
        
//smooth scroll
$(" .menu li a").click(function(e){
    // e.preventDefault();
    $(".menu li a").removeClass("active");
    $(this).addClass("active");
    // console.log($(this).data("scroll"));

   $("html,body").animate({
    scrollTop : $($(this).data("scroll")).offset().top +1
   },1000)
   
    
});



    });






