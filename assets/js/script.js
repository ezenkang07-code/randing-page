
$(".mo-btn-b").mouseover(function () {
  $(".mo-btn-b").css("background-color", "#15A5B6");
});
$(".mo-btn-r").mouseover(function () {
  $(".mo-btn-r").css("background-color", "#E53C30");
});
$(".mo-btn-b").mouseleave(function () {
  $(".mo-btn-b").css("background-color", "#FFFBDB");
});
$(".mo-btn-r").mouseleave(function () {
  $(".mo-btn-r").css("background-color", "#FFFBDB");
});
$(".mo-text").click(function () {
  $(".modal-bg").fadeOut();
});



$(".product-arrow").click(function () {
  $(this).closest(".box").find(".modal-box").fadeIn();
});
$(".modal-box").mouseleave(function () {
  $(this).fadeOut();
});






$(function () {
  const $menuButton = $(".mo-navi");
  const $navigation = $(".mo-gnb");

  function setMenuOpen(isOpen) {
    $navigation.toggleClass("is-open", isOpen);
    $menuButton.attr("aria-expanded", isOpen);
    $menuButton.attr("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  }

  $menuButton.on("click", function () {
    setMenuOpen($menuButton.attr("aria-expanded") !== "true");
  });

  $navigation.find("a").on("click", function () {
    setMenuOpen(false);
  });

  $(document).on("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  $(window).on("resize", function () {
    if (window.matchMedia("(min-width: 1025px)").matches) {
      setMenuOpen(false);
    }
  });
});






$('.footer-arrow').click(function () {
  alert('이메일 전송이 완료되었습니다!');
})

$('.mo-btn-r').click(function () {
  $(location).attr('href', 'https://www.google.com');
})



      var swiper = new Swiper('.mySwiper', {
        slidesPerView: 1.25,
        spaceBetween: 16,
        loop: true,
        speed: 4500,
        autoplay: {
          delay: 0,
          disableOnInteraction: false,
        },
        breakpoints: {
          480: {
            slidesPerView: 1.6,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2.5,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 3.2,
            spaceBetween: 28,
          },
          1200: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        },
      });


/* hero — GSAP Entry & Micro Animation */
(function () {
  function initHeroAnimation() {
    if (typeof gsap === 'undefined') return;

    var heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    var heroTexts = heroSection.querySelectorAll('.container .kv-left-text h2, .container .kv-right-text h2');
    var centerImg = heroSection.querySelector('.kv-center-img img');
    var scrollGuide = heroSection.querySelector('.kv-scroll');
    var scrollArrow = scrollGuide ? scrollGuide.querySelector('svg') : null;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      if (heroTexts.length) gsap.set(heroTexts, { clearProps: 'all' });
      if (centerImg) gsap.set(centerImg, { clearProps: 'all' });
      if (scrollGuide) gsap.set(scrollGuide, { clearProps: 'all' });
      return;
    }

    if (heroTexts.length) {
      gsap.set(heroTexts, { opacity: 0, y: 30 });
      gsap.to(heroTexts, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'power2.out',
        stagger: 0.2,
        delay: 0.15
      });
    }

    if (centerImg) {
      gsap.set(centerImg, { opacity: 0, y: 45, scale: 0.94 });
      gsap.to(centerImg, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.25,
        ease: 'power3.out',
        delay: 0.25
      });
    }

    if (scrollGuide) {
      gsap.set(scrollGuide, { opacity: 0, y: 15 });
      gsap.to(scrollGuide, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.85
      });

      if (scrollArrow) {
        gsap.to(scrollArrow, {
          y: 6,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
          delay: 1.2
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroAnimation);
  } else {
    initHeroAnimation();
  }
})();

/* brand — GSAP ScrollTrigger */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  var brandSection = document.querySelector('#brand');
  if (!brandSection) return;

  var brandImg = brandSection.querySelector('.brand-img img');
  var brandInfos = brandSection.querySelectorAll('.brand-info');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    gsap.set([brandImg].concat(Array.from(brandSection.querySelectorAll('.brand-title h1, .brand-desc p'))), {
      clearProps: 'all'
    });
    return;
  }

  var tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: brandSection,
      start: 'top 70%',
      end: 'bottom top',
      toggleActions: 'play none none reverse'
    }
  });

  if (brandImg && window.getComputedStyle(brandSection.querySelector('.brand-img')).display !== 'none') {
    gsap.set(brandImg, { opacity: 0, scale: 1.12, y: 48 });
    tl.to(brandImg, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1.15
    }, 0);
  }

  brandInfos.forEach(function (info, index) {
    var title = info.querySelector('.brand-title h1');
    var paragraphs = info.querySelectorAll('.brand-desc p');
    var startAt = index === 0 ? 0.15 : 0.55;

    if (title) {
      gsap.set(title, { opacity: 0, y: 56 });
      tl.to(title, {
        opacity: 1,
        y: 0,
        duration: 0.85
      }, startAt);
    }

    if (paragraphs.length) {
      gsap.set(paragraphs, { opacity: 0, y: 36 });
      tl.to(paragraphs, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12
      }, startAt + 0.18);
    }
  });
})();

/* product — GSAP ScrollTrigger & Micro-interactions */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  var productSection = document.querySelector('#product');
  if (!productSection) return;

  var boxes = productSection.querySelectorAll('.box');
  if (!boxes.length) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    gsap.set(boxes, { clearProps: 'all' });
    return;
  }

  // 1. 메인 제품 카드 스크롤 진입 애니메이션
  var productTl = gsap.timeline({
    scrollTrigger: {
      trigger: productSection,
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play none none reverse'
    }
  });

  boxes.forEach(function (box, index) {
    var img = box.querySelector('.product-img-apple img');
    var label = box.querySelector('.product-text');
    var arrow = box.querySelector('.product-arrow');

    gsap.set(box, { opacity: 0, y: 44 });
    if (img) gsap.set(img, { opacity: 0, y: 28, scale: 0.92 });
    if (label) gsap.set(label, { opacity: 0, y: 16 });
    if (arrow) gsap.set(arrow, { opacity: 0, scale: 0.8 });

    var startTime = index * 0.16;

    productTl.to(box, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power3.out'
    }, startTime);

    if (img) {
      productTl.to(img, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: 'back.out(1.15)'
      }, startTime + 0.1);
    }

    if (label) {
      productTl.to(label, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, startTime + 0.2);
    }

    if (arrow) {
      productTl.to(arrow, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'back.out(1.4)'
      }, startTime + 0.2);
    }
  });

  // 2. 데스크톱 마우스 호버 마이크로 인터랙션
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover) {
    boxes.forEach(function (box) {
      var img = box.querySelector('.product-img-apple img');
      var arrowSvg = box.querySelector('.product-arrow svg');
      var modal = box.querySelector('.modal-box');

      box.addEventListener('mouseenter', function () {
        if (modal && window.getComputedStyle(modal).display !== 'none') return;

        gsap.to(box, {
          y: -8,
          duration: 0.35,
          ease: 'power2.out',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.45)'
        });

        if (img) {
          gsap.to(img, {
            y: -6,
            scale: 1.05,
            duration: 0.4,
            ease: 'power2.out'
          });
        }

        if (arrowSvg) {
          gsap.to(arrowSvg, {
            rotation: 45,
            transformOrigin: '50% 50%',
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      });

      box.addEventListener('mouseleave', function () {
        gsap.to(box, {
          y: 0,
          duration: 0.4,
          ease: 'power2.out',
          boxShadow: '0 0 0 rgba(0, 0, 0, 0)'
        });

        if (img) {
          gsap.to(img, {
            y: 0,
            scale: 1,
            duration: 0.4,
            ease: 'power2.out'
          });
        }

        if (arrowSvg) {
          gsap.to(arrowSvg, {
            rotation: 0,
            transformOrigin: '50% 50%',
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      });
    });
  }
})();

/* second-product — GSAP Brewing Story & Fermentation Steps */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  var secondSection = document.querySelector('.second-product');
  if (!secondSection) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var secondContent = secondSection.querySelector('.second-product-content');
  var container2 = secondSection.querySelector('.container2');
  var barrelWrapper = secondSection.querySelector('.product-img');
  var barrelImg = secondSection.querySelector('.product-img img');
  var stepItems = secondSection.querySelectorAll('.content-text');

  if (reduceMotion) {
    gsap.set([secondContent, barrelWrapper, barrelImg].concat(Array.from(stepItems)), {
      clearProps: 'all'
    });
    return;
  }

  // 1. 헤더 영역 (타이틀 & 설명문)
  if (secondContent) {
    var title = secondContent.querySelector('.title');
    var desc = secondContent.querySelector('p');

    var headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: secondContent,
        start: 'top 80%',
        end: 'bottom top',
        toggleActions: 'play none none reverse'
      }
    });

    if (title) {
      gsap.set(title, { opacity: 0, y: 32 });
      headerTl.to(title, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out'
      }, 0);
    }

    if (desc) {
      gsap.set(desc, { opacity: 0, y: 22 });
      headerTl.to(desc, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out'
      }, 0.15);
    }
  }

  // 2. 본문 영역 (오크통 이미지 & 3단계 숙성 과정)
  if (container2) {
    var bodyTl = gsap.timeline({
      scrollTrigger: {
        trigger: container2,
        start: 'top 75%',
        end: 'bottom top',
        toggleActions: 'play none none reverse'
      }
    });

    // 2-1. 오크통 이미지 등장 및 데스크톱 패럴랙스
    if (barrelWrapper && window.getComputedStyle(barrelWrapper).display !== 'none') {
      gsap.set(barrelWrapper, { opacity: 0, y: 44, scale: 0.94 });
      bodyTl.to(barrelWrapper, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.05,
        ease: 'power3.out'
      }, 0);

      var canParallax = window.matchMedia('(min-width: 1025px)').matches;
      if (canParallax && barrelImg) {
        gsap.to(barrelImg, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: container2,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2
          }
        });
      }
    }

    // 2-2. 3단계 발효 과정 순차적 전개 (상단 03 -> 중단 02 -> 하단 01)
    if (stepItems.length) {
      var isMobileLayout = window.matchMedia('(max-width: 768px)').matches;

      stepItems.forEach(function (item, index) {
        var startTime = 0.2 + (index * 0.22);
        var badge = item.querySelector('p.font-size-20');
        var lineSvg = item.querySelector('svg');
        var subText = item.querySelector('.content-sub-text');

        if (isMobileLayout) {
          gsap.set(item, { opacity: 0, y: 28 });
          bodyTl.to(item, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out'
          }, startTime);
        } else {
          // 뱃지: 살짝 왼쪽에서 안착
          if (badge) {
            gsap.set(badge, { opacity: 0, x: -16 });
            bodyTl.to(badge, {
              opacity: 1,
              x: 0,
              duration: 0.5,
              ease: 'power2.out'
            }, startTime);
          }

          // 지시선(SVG): 오크통 쪽에서 오른쪽으로 부드럽게 드로잉
          if (lineSvg) {
            gsap.set(lineSvg, { opacity: 0, scaleX: 0, transformOrigin: 'left center' });
            bodyTl.to(lineSvg, {
              opacity: 1,
              scaleX: 1,
              duration: 0.55,
              ease: 'power2.out'
            }, startTime + 0.1);
          }

          // 서브 텍스트: 선이 그어진 후 우측에서 자연스럽게 슬라이드인
          if (subText) {
            gsap.set(subText, { opacity: 0, x: 20 });
            bodyTl.to(subText, {
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: 'power3.out'
            }, startTime + 0.18);
          }
        }
      });
    }
  }
})();

/* third-product — GSAP Ingredients & Moments */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  var thirdSection = document.querySelector('.third-product');
  if (!thirdSection) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var centerImg = thirdSection.querySelector('.center-image img');
  var textItems = thirdSection.querySelectorAll('.text-item');

  if (reduceMotion) {
    gsap.set([centerImg].concat(Array.from(textItems)), { clearProps: 'all' });
    return;
  }

  var thirdTl = gsap.timeline({
    scrollTrigger: {
      trigger: thirdSection,
      start: 'top 75%',
      end: 'bottom top',
      toggleActions: 'play none none reverse'
    }
  });

  if (centerImg) {
    gsap.set(centerImg, { opacity: 0, scale: 0.88, y: 30 });
    thirdTl.to(centerImg, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1.0,
      ease: 'power3.out'
    }, 0);
  }

  if (textItems.length) {
    gsap.set(textItems, { opacity: 0, y: 24 });
    thirdTl.to(textItems, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power2.out',
      stagger: 0.1
    }, 0.2);
  }
})();

/* insta — GSAP ScrollTrigger Entry */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  var instaSection = document.querySelector('.insta');
  if (!instaSection) return;

  var instaContainer = instaSection.querySelector('.container');
  if (!instaContainer) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  gsap.set(instaContainer, { opacity: 0, y: 35 });
  gsap.to(instaContainer, {
    opacity: 1,
    y: 0,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: instaSection,
      start: 'top 80%',
      once: true
    }
  });
})();
