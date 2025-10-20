//$(function(){

  // 업무사비스
  // var CustomizedSwiper01;
  // var slideReset = function(slide){
  //   if(slide && slide.__swiper__){
  //     slide.destroy();
  //     $('.slide-Customized01').removeClass('swiper-pc');
  //     $('.slide-Customized02').removeClass('swiper-pc');
  //   }
  //   if(slide == undefined) return;
  // }

  // var cusSlide1Create = function(type){
  //   if(type == 'pc'){
  //     CustomizedSwiper01 = new Swiper('.slide-Customized01', {
  //       slidesPerView: 2,
  //       spaceBetween: 12,
  //       pagination: {
  //         el: ".swiper-pagination",
  //         clickable: true,
  //       },
  //       effect: 'slide',
  //       speed: 800,
  //       debugger: true,
  //       mousewheel: false,
  //       loop: false,
  //       autoplay: {
  //         delay: 450,
  //       },
  //       centeredSlides: false,
  //       navigation: {
  //         nextEl: '.ms1 .slide--control .btn-slide-next',
  //         prevEl: '.ms1 .slide--control .btn-slide-prev',
  //       },
  //       breakpoints:{
  //         1300:{
  //           slidesPerView: 4,
  //         }
  //       }
  //     });

  //     $('.slide-Customized01').addClass('swiper-pc');
  //   }else if( type == 'mo'){
  //     CustomizedSwiper01 = new Swiper('.slide-Customized01', {
  //       slidesPerView: 2,
  //       grid: {
  //         rows: 2,
  //       },
  //       spaceBetween: 12,
  //       pagination: {
  //         el: ".swiper-pagination",
  //         clickable: true,
  //       },
  //       effect: 'slide',
  //       speed: 800,
  //       debugger: true,
  //       mousewheel: false,
  //       loop: false,
  //       centeredSlides: false,
  //       navigation: {
  //         nextEl: '.ms1 .slide--control .btn-slide-next',
  //         prevEl: '.ms1 .slide--control .btn-slide-prev',
  //       },
  //     });
  //   }
  // }

  // $(window).resize(function(){
  //   if($(window).outerWidth() > 999){
  //     if( !$('.slide-Customized01').hasClass('swiper-pc') ){
  //       //console.log('pc생성');
  //       slideReset(CustomizedSwiper01);
  //       cusSlide1Create('pc');
  //     }
  //   }else{
  //     slideReset(CustomizedSwiper01);
  //     cusSlide1Create('mo');
  //   }
  //   setPlayButton();
  // });

  // playbutton
//   function setPlayButton(){
//     var wWidth = $(window).outerWidth();
//     $('.ms1 .btn-slide-autoplay').css('display', 'block');
//     if(wWidth > 1000 && wWidth < 1299){
//       if($('.slide-Customized01 .swiper-slide').length < 4){
//         $('.ms1 .btn-slide-autoplay').css('display', 'none');
//       }
//     }

//     if(wWidth > 1300){
//       if($('.slide-Customized01 .swiper-slide').length < 5){
//         $('.ms1 .btn-slide-autoplay').css('display', 'none');
//       }
//     }
//   }

//   if($(window).width() > 1000){
//     cusSlide1Create('pc');
//   }else{
//     cusSlide1Create('mo');
//   }
//   setPlayButton();
  
  
//   $(".ms1 .btn-slide-autoplay").click(function(){
//     //console.log($(this));
//     if($(this).is('.pause')){
//       $(this).removeClass('pause')
//       CustomizedSwiper01.autoplay.start();
//     }else{
//       $(this).addClass('pause')
//       CustomizedSwiper01.autoplay.stop(); 
//     }
//   });

//   // 민원서비스
//   var CustomizedSwiper02;
//   var cusSlide2Create = function(type){
//     if(type == 'pc'){
//       CustomizedSwiper02 = new Swiper('.slide-Customized02', {
//         slidesPerView: 3,
//         effect: 'slide',
//         speed: 800,
//         spaceBetween: 20,
//         mousewheel: false,
//         loop: false,
//         autoplay: {
//           delay: 450,
//         },
//         centeredSlides: false,
//         navigation: {
//             nextEl: '.ms2 .slide--control .btn-slide-next',
//             prevEl: '.ms2 .slide--control .btn-slide-prev',
//         },
//         breakpoints: {
//             1300: {
//               grid:false,
//               slidesPerView: 4,
//             }
//         },
//       });

//       $('.slide-Customized02').addClass('swiper-pc');
//     }else if( type == 'mo'){
//       CustomizedSwiper02 = new Swiper('.slide-Customized02', {
//         slidesPerView: 2,
//         grid: {
//           rows: 2,
//         },
//         spaceBetween: 12,
//         effect: 'slide',
//         speed: 800,
//         spaceBetween: 12,
//         debugger: true,
//         mousewheel: false,
//         loop: false,
//         centeredSlides: false,
//         navigation: {
//             nextEl: '.ms2 .slide--control .btn-slide-next',
//             prevEl: '.ms2 .slide--control .btn-slide-prev',
//         },
//       });
//     }
//   }

//   $(window).resize(function(){
//     if($(window).outerWidth() > 999){
//       if( !$('.slide-Customized02').hasClass('swiper-pc') ){
//         slideReset(CustomizedSwiper02);
//         cusSlide2Create('pc');
//       }
//     }else{
//       slideReset(CustomizedSwiper02);
//       cusSlide2Create('mo');
//     }
//     setPlayButton2();
//   });

//   // playbutton
//   function setPlayButton2(){
//     var wWidth = $(window).outerWidth();
//     $(".ms2 .btn-slide-autoplay").css('display', 'block');
//     if(wWidth > 1000 && wWidth < 1299){
//       if($('.slide-Customized02 .swiper-slide').length < 4){
//         $(".ms2 .btn-slide-autoplay").css('display', 'none');
//       }
//     }

//     if(wWidth > 1300){
//       if($('.slide-Customized02 .swiper-slide').length < 5){
//         $(".ms2 .btn-slide-autoplay").css('display', 'none');
//       }
//     }
//   }

//   if($(window).width() > 1000){
//     cusSlide2Create('pc');
//   }else{
//     cusSlide2Create('mo');
//   }
//   setPlayButton2();

  
//   $(".ms2 .btn-slide-autoplay").click(function(){
//     if($(this).is('.pause')){
//       $(this).removeClass('pause')
//       CustomizedSwiper02.autoplay.start();
//     }else{
//       $(this).addClass('pause')
//       CustomizedSwiper02.autoplay.stop(); 
//     }
//   });


//   // 알려드립니다.
//   if($('.slide-Customized03 .swiper-slide').length < 2){
//     $('.btn-button-autplay2').css('display','none');
//   }

//   const CustomizedSwiper03 = new Swiper('.slide-Customized03', {
//     direction: 'horizontal',
//     autoHeight: true,
//     effect: 'slide',
//     speed: 800,
//     autoplay: true,
//     slidesPerView: 1,
//     spaceBetween: 0,
//     debugger: true,
//     mousewheel: false,
//     loop: true,
//     spaceBetween: 20,
//     centeredSlides: false,
//     navigation: {
//         nextEl: '.ms4 .slide--control2 .btn-slide-next2',
//         prevEl: '.ms4 .slide--control2 .btn-slide-prev2',
//     },
//     pagination: {
//       el: ".swiper-pagination2",
//       type: "fraction",
//     },
//     breakpoints: {
//         1000: {
//             slidesPerView: 1,
//             spaceBetween: 20,
//         },
//     },
//   })

//   $(".ms4 .btn-button-autplay").click(function(){
//     if($(this).is('.pause')){
//       $(this).removeClass('pause')
//       CustomizedSwiper03.autoplay.start();
//     }else{
//       $(this).addClass('pause')
//       CustomizedSwiper03.autoplay.stop(); 
//     }
//   });



//   // 공지사항
//   // init
//   var noticeSiceInit = function(){
//     $('.slide-Customized04 .ms-s-txt').each(function(){
//       $(this).html( $(this).html().replace(/<[^>]*>.*?>/g,'') );
//     });
//   }
//   noticeSiceInit();

//   const CustomizedSwiper04 = new Swiper('.slide-Customized04', {
//     centeredSlides: true,
//     direction: 'horizontal',
//     autoHeight: true,
//     effect: 'slide',
//     speed: 800,
//     autoplay: true,
//     spaceBetween: 24,
//     slidesPerView: "auto",
//     debugger: true,
//     mousewheel: false,
//     loop: false,
//     centeredSlides: false,
//     navigation: {
//         nextEl: '.ms5 .slide--control .btn-slide-next',
//         prevEl: '.ms5 .slide--control .btn-slide-prev',
//     },
//     breakpoints: {
//         1000: {
//             slidesPerView: 3,
//             spaceBetween: 24,
//         },
//         1200: {
//           slidesPerView: 4,
//           spaceBetween: 24,
//         },
//     },
    
//   })

//   const CustomizedSwiper05 = new Swiper('.slide-Customized05', {
//     direction: 'horizontal',
//     effect: 'slide',
//     speed: 800,
//     spaceBetween: 24,
//     autoplay: false,
//     slidesPerView: "auto",
//     debugger: true,
//     mousewheel: false,
//     loop: false,
//     centeredSlides: false,
//     navigation: {
//         nextEl: '.ms6 .slide--control .btn-slide-next',
//         prevEl: '.ms6 .slide--control .btn-slide-prev',
//     },
//     breakpoints: {
//         800: {
//             slidesPerView: 2,
//             spaceBetween: 24,
//         },
//         1100: {
//             slidesPerView: 3,
//             spaceBetween: 24,
//         },
//         1200: {
//           slidesPerView: 4,
//           spaceBetween: 24,
//         },
//     },
//   })
// })

// var noticeModal = {};
// noticeModal.counter = function(){
//   var c = 0;
//   $('.noticemodal').each(function(){
//     if($(this).is(':visible')) c++;
//   });
//   return c;
//   // return $('.noticemodal-wrap').find('.noticemodal-active').length;
// }
// noticeModal.close = function(btn){
//   var modal = $(btn).closest('.noticemodal');
//   modal.addClass('noticemodal-ani-close');
//   setTimeout(function(){
//     modal.removeClass('noticemodal-ani-close noticemodal-active');
//     modal.css('display','none');

//     if(noticeModal.counter() < 1){
//       $('.noticemodal-wrap').css('display','none');
//     }

//   },250);
// }