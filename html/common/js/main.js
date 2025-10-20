
document.addEventListener('DOMContentLoaded', () => {
	// 탭 클릭
	$('.mBtn').on('click', function(){
		$('.mBtn').removeClass('selected');
		$('.mBtn.'+$(this).data('code')).addClass('selected');
		$('.hero-apply-list').addClass('disNone');
		$('.'+$(this).data('code')).removeClass('disNone');
	});

    const slideFixBanner = document.querySelector('.topfix-notice');
    const todayClose = document.querySelector('#todayClose');

    document.getElementById("topfixClose").addEventListener("click" , () => {
        gsap.to(slideFixBanner, {
            marginTop: '-80px',
            duration: 0.5,
            ease: 'power2.out',
            onComplete: () => {
                slideFixBanner.style.display = 'none';
                if (todayClose.checked) {
                    document.cookie = 'hideTopBanner=true; path=/; max-age=' + (60 * 60 * 24); // 1일 유지
                }
            }
        });
    })
    if (document.cookie.includes('hideTopBanner=true')) {
        slideFixBanner.style.display = 'none';
    } else {
        if(slideFixBanner){
            var topSlide = new Splide(".topfix-notice .splide", {
                i18n: {
                    prev: "이전 슬라이드",
                    next: "다음 슬라이드",
                    first: "첫 번째 슬라이드로 이동",
                    last: "마지막 슬라이드로 이동",
                    slideX: "%s번 슬라이드로 이동",
                    pageX: "%s번 페이지로 이동",
                    play: "자동 재생 시작",
                    pause: "자동 재생 일시정지",
                },
                padding: 0,
                gap: "0px",
                type: "slide",
                autoplay: true,
                pagination: false,
                accessibility: true,
                arrows: true,
                slideFocus: true, // 비활성 슬라이드에 있는 링크도 포커스 가능하게 만듦
                focusableNodes: "a, button", // 포커스 가능한 노드를 a, button으로 제한
                pauseOnHover: false,
                pauseOnFocus: false,
            });

            const totalSlidesElement = document.getElementById("total-slides");
            const currentSlideElement = document.getElementById("current-slide");
            topSlide.on("mounted", function () {
                const totalSlides = topSlide.length; // mounted 이후에 슬라이드 개수 가져오기
                totalSlidesElement.textContent = totalSlides; // 총 슬라이드 개수 표시
                currentSlideElement.textContent = topSlide.index + 1; // 초기 슬라이드 인덱스
            });

            topSlide.on("move", function (newIndex) {
                currentSlideElement.textContent = newIndex + 1; // 슬라이드 변경 시 인덱스 업데이트
            });

            const playPauseButton = document.querySelector(".splide__toggle");
            let isPlaying = true;

            playPauseButton.addEventListener("click", () => {
            if (isPlaying) {
                topSlide.Components.Autoplay.pause();
                //playPauseButton.textContent = "재생";
            } else {
                topSlide.Components.Autoplay.play();
                //playPauseButton.textContent = "일시정지";
            }
            isPlaying = !isPlaying;
            });
            topSlide.mount();
        }
    }



    class NoticePopup {
        constructor() {
          this.popup = document.getElementById("noticePopup");
          this.closeBtn = document.getElementById("closeNoticePopup");
          this.slideCounter = document.getElementById("noticeSlideCounter");
          this.playPauseBtn = document.getElementById("noticePlayPauseBtn");
          this.prevBtn = document.getElementById("noticePrevBtn");
          this.nextBtn = document.getElementById("noticeNextBtn");
          this.isPlaying = true;
          this.splide = null;

          // 쿠키 확인 후 실행 여부 결정
            if (document.cookie.includes('hideNoticeBanner=true') || this.popup == null) {
                //this.popup.remove()
                return; // 실행 중단
            } else {
                this.popup.style.display = 'flex';
                this.initPopup();
                this.initSlider();
            }
        }
        initPopup() {
          if (!this.popup || !this.closeBtn) return;

          this.closeBtn.focus()
          const closePopup = () => {

            this.popup.style.backgroundColor = 'transparent';
            gsap.to(this.popup, {
                scale: 0,
                opacity: 0,
                transformOrigin: "center",
                duration: 0.7,
                ease: "power2.out",
                onComplete: () => {
                    //slideFixBanner.style.display = 'none';
                    if (document.getElementById('todayNoticeClose').checked) {
                        document.cookie = 'hideNoticeBanner=true; path=/; max-age=' + (60 * 60 * 24); // 1일 유지
                    }
                    this.splide.destroy();
                    this.popup.remove();
                }
            });
          };

          this.closeBtn.addEventListener("click", closePopup);
          this.popup.addEventListener("click", (e) => {
            if (e.target === this.popup) closePopup();
          });

          document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closePopup();
          });
        }

        initSlider() {
          const totalSlides = document.querySelectorAll("#noticeSplide .splide__slide").length;
          if(!document.querySelector('#noticeSplide')){

          } else {
          this.splide = new Splide("#noticeSplide", {
            type: "loop",
            i18n: {
                prev: "이전 슬라이드",
                next: "다음 슬라이드",
                first: "첫 번째 슬라이드로 이동",
                last: "마지막 슬라이드로 이동",
                slideX: "%s번 슬라이드로 이동",
                pageX: "%s번 페이지로 이동",
                play: "자동 재생 시작",
                pause: "자동 재생 일시정지",
            },
            autoplay: true,
            interval: 3000,
            pauseOnHover: true,
            pauseOnFocus: true,
            arrows: false,
            pagination: false,
            accessibility: true,
            slideFocus: true, // 비활성 슬라이드에 있는 링크도 포커스 가능하게 만듦
            focusableNodes: "a, button", // 포커스 가능한 노드를 a, button으로 제한
            keyboard: false,
            drag: totalSlides > 1, // 1개일 때 드래그(터치 슬라이드) 비활성화
            swipe: totalSlides > 1, // 1개일 때 스와이프 비활성화
          });

          this.splide.on("mounted move", () => {
            const index = this.splide.index + 1;
            this.slideCounter.textContent = `${index} / ${totalSlides}`;
          });

          this.splide.mount();

          this.prevBtn.addEventListener("click", () => this.splide.go("-1"));
          this.nextBtn.addEventListener("click", () => this.splide.go("+1"));
          this.playPauseBtn.addEventListener("click", () => this.togglePlayPause());
            }
        }

        togglePlayPause() {
		  if (this.isPlaying) {
		    this.splide.options.autoplay = false;
		    this.splide.Components.Autoplay.pause();
		    this.playPauseBtn.setAttribute("aria-label", "재생");
		    this.playPauseBtn.classList.add("_play");
		  } else {
		    this.splide.options.autoplay = true;
		    this.splide.Components.Autoplay.play();
		    this.playPauseBtn.setAttribute("aria-label", "일시정지");
		    this.playPauseBtn.classList.remove("_play");
		  }
		  this.isPlaying = !this.isPlaying;
		}

      }

      new NoticePopup();


        function initializeSlider(selector) {
            const sliderElement = document.querySelector(`${selector} .splide`);
            if (!sliderElement) return; // 해당 슬라이더가 없으면 실행하지 않음
            var slider = new Splide(sliderElement, {
                i18n: {
                    prev: "이전 슬라이드",
                    next: "다음 슬라이드",
                    first: "첫 번째 슬라이드로 이동",
                    last: "마지막 슬라이드로 이동",
                    slideX: "%s번 슬라이드로 이동",
                    pageX: "%s번 페이지로 이동",
                    play: "자동 재생 시작",
                    pause: "자동 재생 일시정지",
                },
                padding: 0,
                gap: "0px",
                type: "loop",
                autoplay: true,
                pagination: false,
                accessibility: true,
                arrows: false,
                slideFocus: true,
                focusableNodes: "a, button",
                pauseOnHover: false,
                pauseOnFocus: false,
            });
            const totalSlidesElement = document.querySelector(`${selector} .total-slides`);
            const currentSlideElement = document.querySelector(`${selector} .current-slide`);
            const prevBtn = document.querySelector(`${selector} .prev-btn`);
            const nextBtn = document.querySelector(`${selector} .next-btn`);
            const playPauseButton = document.querySelector(`${selector} .splide__toggle`);
            slider.on("mounted", function () {
                totalSlidesElement.textContent = slider.length;
                currentSlideElement.textContent = slider.index + 1;
            });

            slider.on("move", function (newIndex) {
                currentSlideElement.textContent = newIndex + 1;
            });
            // 이전/다음 버튼 기능 추가
            prevBtn?.addEventListener("click", () => slider.go("-1"));
            nextBtn?.addEventListener("click", () => slider.go("+1"));
            // 재생/정지 버튼 기능 추가
            let isPlaying = true;
            playPauseButton?.addEventListener("click", () => {
                if (isPlaying) {
                    slider.Components.Autoplay.pause();
                } else {
                    slider.Components.Autoplay.play();
                }
                isPlaying = !isPlaying;
            });
            slider.mount();
        }
        [".banner-slider"].forEach(initializeSlider);

        var serviceTabSlide1 = new Splide('.hero-service-slider .splide', {
            type      : 'loop',
            autoWidth : true,
            //focus     : 'center',
            autoplay  : false,
            //interval  : 3000,
            speed     : 2000,
            arrows    : true,
            pagination: false,
            gap       : '20px',
            pauseOnHover: false,
            breakpoints: {
                768: {
                    gap : '10px',
                    autoWidth: false,
                    perPage : 1
                }
            }
        }).mount();
        var serviceTabSlide2 = new Splide('.hero-service-slider2 .splide', {
            //type      : 'loop',
            perPage   : 3,
            //autoWidth : true,
            //focus     : 'center',
            autoplay  : false,
            //interval  : 3000,
            speed     : 2000,
            arrows    : true,
            pagination: false,
            gap       : '20px',
            pauseOnHover: false,
            breakpoints: {
                1200: {
                    perPage : 2,
                },
                768: {
                    perPage : 1,
                }
            }
        }).mount();

        var issueSlider = new Splide('.hero-issue-slider .splide', {
            perPage   : 3,
            autoplay  : false,
            speed     : 2000,
            arrows    : false,
            pagination: false,
            gap       : '20px',
            pauseOnHover: false,
            breakpoints: {
                1000: {
                    perPage   : 3,
                 },
                 768: {
                    perPage   : 2,
                 },
                 600: {
                    perPage   : 1,
                 }
            }

        }).mount();

        var issuePrevButton = document.querySelector('.issue-slider-prev');
        var issueNextButton = document.querySelector('.issue-slider-next');
        var issueCurrentSlide = document.querySelector('.issue-slider-current');
        var issueTotalSlides = document.querySelector('.issue-slider-total');

        // 전체 슬라이드 개수 설정
        issueTotalSlides.textContent = issueSlider.length;

        // 슬라이드 변경 시 현재 인덱스 업데이트
        issueSlider.on('moved', function (newIndex) {
            issueCurrentSlide.textContent = newIndex + 1;
        });

        // 이전 버튼 클릭 시 이전 슬라이드로 이동
        issuePrevButton.addEventListener('click', function () {
            issueSlider.go('-1');
        });

        // 다음 버튼 클릭 시 다음 슬라이드로 이동
        issueNextButton.addEventListener('click', function () {
            issueSlider.go('+1');
        });

        document.querySelectorAll(".tab-btn").forEach(button => {
            button.addEventListener("click", function () {
                document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("selected"));
                this.classList.add("selected");

                document.querySelectorAll(".hero-service-slider, .hero-service-slider2")
                    .forEach(slider => slider.style.display = "none");
                document.querySelector(`.${this.dataset.target}`).style.display = 'block'
            });
        });




});