$(document).ready(function () {
  
  $('.burger-menu').click(function () {
    $(this).toggleClass('active');
    $('.gnav').slideToggle();
  });
  
})