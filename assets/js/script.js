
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
    if (window.sipdLenis) {
      if (isOpen) {
        window.sipdLenis.stop();
      } else {
        window.sipdLenis.start();
      }
    }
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


/* Smooth Scroll (Lenis + GSAP ScrollTrigger Sync) */
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  if (typeof Lenis !== 'undefined') {
    var lenis = new Lenis({
      duration: 1.15,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5
    });

    window.sipdLenis = lenis;

    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
    }

    if (typeof gsap !== 'undefined') {
      gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    // 앵커 링크 클릭 시 부드러운 스크롤 이동
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        var targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        e.preventDefault();
        var headerEl = document.querySelector('header');
        var headerOffset = headerEl ? headerEl.offsetHeight : 0;

        lenis.scrollTo(targetEl, {
          offset: targetId === '#home' ? 0 : -headerOffset,
          duration: 1.1
        });
      });
    });
  }

  window.addEventListener('load', function () {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
    if (typeof AOS !== 'undefined') {
      AOS.refresh();
    }
  });
})();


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

  function wrapWordsForFill(el) {
    var spans = [];
    var nodes = Array.prototype.slice.call(el.childNodes);

    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        var text = node.nodeValue;
        if (!text) return;
        var parts = text.replace(/\s+/g, ' ').split(/(\s+)/);
        var frag = document.createDocumentFragment();

        parts.forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var span = document.createElement('span');
            span.className = 'brand-reveal-word';
            span.textContent = part;
            frag.appendChild(span);
            spans.push(span);
          }
        });

        el.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== 'BR') {
        spans = spans.concat(wrapWordsForFill(node));
      }
    });

    return spans;
  }

  brandInfos.forEach(function (info, index) {
    var title = info.querySelector('.brand-title h1');
    var desc = info.querySelector('.brand-desc');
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

    if (desc && paragraphs.length) {
      var words = [];
      paragraphs.forEach(function (p) {
        words = words.concat(wrapWordsForFill(p));
      });

      if (words.length) {
        gsap.to(words, {
          color: '#FBF8EC',
          duration: 0.6,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: desc,
            start: 'top 82%',
            end: 'bottom 52%',
            scrub: 0.6
          }
        });
      }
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
        start: 'top 68%',
        end: 'bottom top',
        toggleActions: 'play none none reverse'
      }
    });

    if (title) {
      gsap.set(title, { opacity: 0, y: 54 });
      headerTl.to(title, {
        opacity: 1,
        y: 0,
        duration: 0.95,
        ease: 'power3.out'
      }, 0);
    }

    if (desc) {
      gsap.set(desc, { opacity: 0, y: 38 });
      headerTl.to(desc, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out'
      }, 0.18);
    }
  }

  // 2. 본문 영역 (오크통 이미지 & 3단계 숙성 과정)
  if (container2) {
    var bodyTl = gsap.timeline({
      scrollTrigger: {
        trigger: container2,
        start: 'top 66%',
        end: 'bottom top',
        toggleActions: 'play none none reverse'
      }
    });

    // 2-1. 오크통 이미지 등장 및 데스크톱 패럴랙스
    if (barrelWrapper && window.getComputedStyle(barrelWrapper).display !== 'none') {
      gsap.set(barrelWrapper, { opacity: 0, y: 72, scale: 0.86 });
      bodyTl.to(barrelWrapper, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.15,
        ease: 'power3.out'
      }, 0);

      var canParallax = window.matchMedia('(min-width: 1025px)').matches;
      if (canParallax && barrelImg) {
        gsap.fromTo(barrelImg,
          { yPercent: -8 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: container2,
              start: 'top bottom',
              end: 'bottom 80%',
              scrub: 1.1
            }
          }
        );
      }
    }

    // 2-2. 3단계 발효 과정 순차적 전개 (상단 03 -> 중단 02 -> 하단 01)
    if (stepItems.length) {
      var isMobileLayout = window.matchMedia('(max-width: 768px)').matches;

      stepItems.forEach(function (item, index) {
        var startTime = 0.18 + (index * 0.28);
        var badge = item.querySelector('p.font-size-20');
        var lineSvg = item.querySelector('svg');
        var subText = item.querySelector('.content-sub-text');

        if (isMobileLayout) {
          gsap.set(item, { opacity: 0, y: 48 });
          gsap.to(item, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              end: 'bottom top',
              toggleActions: 'play none none reverse'
            }
          });
        } else {
          // 뱃지: 왼쪽에서 안착
          if (badge) {
            gsap.set(badge, { opacity: 0, x: -36 });
            bodyTl.to(badge, {
              opacity: 1,
              x: 0,
              duration: 0.6,
              ease: 'power3.out'
            }, startTime);
          }

          // 지시선(SVG): 오크통 쪽에서 오른쪽으로 선명하게 드로잉
          if (lineSvg) {
            gsap.set(lineSvg, { opacity: 0, scaleX: 0, transformOrigin: 'left center' });
            bodyTl.to(lineSvg, {
              opacity: 1,
              scaleX: 1,
              duration: 0.7,
              ease: 'power2.inOut'
            }, startTime + 0.12);
          }

          // 서브 텍스트: 선이 그어진 후 우측에서 슬라이드인
          if (subText) {
            gsap.set(subText, { opacity: 0, x: 48 });
            bodyTl.to(subText, {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: 'power3.out'
            }, startTime + 0.24);
          }
        }
      });
    }
  }
})();

/* third-product — GSAP Radial Burst & Centerpiece Float */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  var thirdSection = document.querySelector('.third-product');
  if (!thirdSection) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var centerWrap = thirdSection.querySelector('.center-image');
  var centerImg = thirdSection.querySelector('.center-image img');
  var leftItems = thirdSection.querySelectorAll('.left-column .text-item');
  var rightItems = thirdSection.querySelectorAll('.right-column .text-item');
  var allItems = thirdSection.querySelectorAll('.text-item');
  var highlights = thirdSection.querySelectorAll('.text-item .highlight');

  if (reduceMotion) {
    gsap.set([centerWrap, centerImg].concat(Array.from(allItems), Array.from(highlights)), { clearProps: 'all' });
    return;
  }

  var thirdTl = gsap.timeline({
    scrollTrigger: {
      trigger: thirdSection,
      start: 'top 66%',
      end: 'bottom top',
      toggleActions: 'play none none reverse'
    }
  });

  // 1. 중앙 맥주잔 일러스트: 탄성 있게 팝업 등장 + 부드러운 부유(Float) 모션
  if (centerWrap) {
    gsap.set(centerWrap, { opacity: 0, scale: 0.65, rotation: -6 });
    thirdTl.to(centerWrap, {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 1.0,
      ease: 'back.out(1.6)'
    }, 0);
  }

  if (centerImg) {
    gsap.fromTo(centerImg,
      { y: -6 },
      {
        y: 6,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      }
    );
  }

  // 2. 좌/우 텍스트: 중앙 맥주잔을 기준으로 바깥쪽으로 대칭 방사형 확산
  var isMobileLayout = window.matchMedia('(max-width: 768px)').matches;

  if (isMobileLayout) {
    allItems.forEach(function (item, index) {
      var fromX = index % 2 === 0 ? -42 : 42;
      gsap.set(item, { opacity: 0, x: fromX, scale: 0.94 });
      thirdTl.to(item, {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.75,
        ease: 'back.out(1.25)'
      }, 0.2 + (index * 0.12));
    });
  } else {
    var pairCount = Math.max(leftItems.length, rightItems.length);
    for (var i = 0; i < pairCount; i++) {
      var pairStart = 0.22 + (i * 0.2);

      if (leftItems[i]) {
        gsap.set(leftItems[i], { opacity: 0, x: 75, scale: 0.86 });
        thirdTl.to(leftItems[i], {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.85,
          ease: 'back.out(1.3)'
        }, pairStart);
      }

      if (rightItems[i]) {
        gsap.set(rightItems[i], { opacity: 0, x: -75, scale: 0.86 });
        thirdTl.to(rightItems[i], {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.85,
          ease: 'back.out(1.3)'
        }, pairStart);
      }
    }
  }

  // 3. 노란색 포인트 텍스트 하이라이트 글로우 플래시
  if (highlights.length) {
    thirdTl.fromTo(highlights,
      { textShadow: '0 0 18px rgba(254, 212, 71, 0.75)' },
      {
        textShadow: '0 0 0px rgba(254, 212, 71, 0)',
        duration: 0.9,
        stagger: 0.08,
        ease: 'power2.out'
      },
      0.55
    );
  }
})();

/* about — GSAP Delayed ScrollTrigger (third-product 다음 스크롤 시 등장) */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  var aboutSection = document.querySelector('#about');
  if (!aboutSection) return;

  var cards = aboutSection.querySelectorAll('.about-card, .about-card-reverse, .about-card-reverse-2');
  if (!cards.length) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    gsap.set(cards, { clearProps: 'all' });
    return;
  }

  cards.forEach(function (card, index) {
    var img = card.querySelector('.card-img, .card-img-reverse');
    var content = card.querySelector('.card-content, .card-content-reverse, .card-content-reverse-2');
    var isReverse = card.classList.contains('about-card-reverse') || card.classList.contains('about-card-reverse-2');

    // 첫 번째 카드는 third-product와 동시에 올라오지 않도록 한 번 더 스크롤한 시점(top 50%)에 등장
    var triggerStart = index === 0 ? 'top 50%' : 'top 72%';

    gsap.set(card, { opacity: 0, y: 60 });

    var cardTl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: triggerStart,
        end: 'bottom top',
        toggleActions: 'play none none reverse'
      }
    });

    cardTl.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power3.out'
    }, 0);

    if (img) {
      gsap.set(img, { opacity: 0, x: isReverse ? 36 : -36 });
      cardTl.to(img, {
        opacity: 1,
        x: 0,
        duration: 0.85,
        ease: 'power3.out'
      }, 0.1);
    }

    if (content) {
      gsap.set(content, { opacity: 0, x: isReverse ? -36 : 36 });
      cardTl.to(content, {
        opacity: 1,
        x: 0,
        duration: 0.85,
        ease: 'power3.out'
      }, 0.16);
    }
  });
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
