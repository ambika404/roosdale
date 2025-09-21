// alert("js")
$(document).ready(function (){
    $('.card1-part').hide();
    $(".link-part").on('click',function (){
        $('.card-part').hide();
        $('.card1-part').show();
    })
    // 3
     $('.card3-part').hide();
     $('.card2-part').hide();
    $(".link-part3").on('click',function (){
        $('.card-part').hide();
        $('.card1-part').hide();
        $('.card2-part').show();
    })
})