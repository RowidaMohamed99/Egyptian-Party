let navWidth = $('.side-bar').innerWidth();

$(".open").click(function(){
    if ($('.side-bar').position().left === 0) {


$('.side-bar').animate({left: "-15.625rem"},1000);
    $('.open').animate({ marginLeft: 0 }, 1000);
}
else{
        $('.side-bar').animate({left: "0rem"},1000);
    $('.open').animate({ marginLeft: navWidth }, 1000);
}})

$(".close-btn").click(function(){
    $('.side-bar').animate({left: "-15.625rem"},1000);
    $('.open').animate({ marginLeft: 0 }, 1000);
});
// duration
let endTime = new Date ("Dec 31, 2025 23:59:59").getTime();
setInterval(function(){
    let nowTime = new Date().getTime();
    let duration = endTime - nowTime;
    let days = Math.floor(duration / (1000 * 60 * 60 * 24));
    let hours = Math.floor((duration % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((duration % (1000 * 60)) / 1000);

    $(".days").text(days + "D");
    $(".hours").text(hours + "H");
    $(".minutes").text(minutes + "M");
    $(".seconds").text(seconds + "S");
},1000);


// Accordion
$(".singer h3").click(function(){
    $(this).next().slideToggle(1000);
    $(".singer p").not($(this).next()).slideUp(1000);
})

$("textarea").keyup(function(){
    let length = $(this).val().length;
    $(".chars-").text(100 - length);

})
