$(document).ready(function () {
  $(".colmain-2 .col-2-fi li").on("mouseenter", function () {
    $(this).find(".sub-ul").stop(true, true).slideDown();
  });

  $(".colmain-2 .col-2-fi li").on("mouseleave", function () {
    $(this).find(".sub-ul").stop(true, true).slideUp();
  });

  $(".sub-ul li").hover(
    function () {
      $(this).addClass("hovered").addClass("left-padding");
    },
    function () {
      $(this).removeClass("hovered").removeClass("left-padding");
    }
  );

  $(".colmain-2 .col-2-fi li a").hover(
    function () {
      $(this).addClass("rote");
    },
    function () {
      $(this).removeClass("rote");
    }
  );

  $(".colmain-2 .col-2-fi li").on("mouseenter", function () {
    $(this).not(".sub-ul li").css("color", "#45f882");
  });
  $(".colmain-2 .col-2-fi li").on("mouseleave", function () {
    $(this).not(".active").css("color", "white");
  });

  $(".he-side-button").on("click", function () {
    $(".header-side")
      .addClass("header-side1")
      .css("animation-timing-function", "ease-in");
  });
  $(".button-img").on("click", function () {
    $(".header-side")
      .removeClass("header-side1")
      .css("animation-timing-function", "ease-in");
  });

  $(".search-click").on("click", function () {
    $(".search").addClass("search1");
  });
  $(".search-button").on("click", function () {
    $(".search").removeClass("search1");
  });
  $(".he-side-button").on("mouseenter", function () {
    $(this).find(".child1").stop(true, true).addClass("child1-one");
    $(this).find(".child3").stop(true, true).addClass("child2-two");
  });
  $(".he-side-button").on("mouseleave", function () {
    $(this).find(".child1").removeClass("child1-one");
    $(this).find(".child3").removeClass("child2-two");
  });

  $(".button-li").on("mouseenter", function () {
    $(this).find(".he-img path").css("fill", "black");
    $(this).find(".he-button1 p").css("color", "black");
    $(this).find(".he-button").stop(true, true).addClass("hello");
  });
  $(".button-li").on("mouseleave", function () {
    $(this).find(".he-img path").css("fill", "white");
    $(this).find(".he-button1 p").css("color", "white");
    $(this).find(".he-button").stop(true, true).removeClass("hello");
  });

  $(".slider-ul li").on("mouseenter", function () {
    $(".slider-ul li").not(this).css("opacity", "0.3");
  });
  $(".slider-ul li").on("mouseleave", function () {
    $(".slider-ul li").not(this).css("opacity", "1");
  });

  $(".f-col2 ul li a ").on("mouseenter", function () {
    $(this).addClass("bottom-line");
  });
  $(".f-col2 ul li a").on("mouseleave", function () {
    $(this).removeClass("bottom-line");
  });

  $(" .se6-card-1 ul li").on("mouseenter", function () {
    $(this).addClass("dot-hover");
  });

  $(" .se6-card-1 ul li").on("mouseleave", function () {
    $(this).removeClass("dot-hover");
  });

  $(".list-sub-ul").hide();

  $(".list-ul-button").on("click", function () {
    $(this).toggleClass("bg-button");
    $(this).next(".list-sub-ul").toggle();
    $(this).toggleClass("su-ul");
    $(this).toggleClass("hello-ul");
    $(this).toggleClass("hello-ul-1");
  });

  $(".list-button").on("click", function () {
    $(".list-page").addClass("list-page-display");
    $(".list-button-img img").addClass("img-rotate");
  });
  $(".list-button-img").on("click", function () {
    $(".list-page").removeClass("list-page-display");
    $(".list-button-img img").removeClass("img-rotate");
  });

  let lastScrollTop = 0;

  $(".header-1").css("background", "none");

  $(window).on("scroll", function () {
    let currentScroll = $(this).scrollTop();

    if (currentScroll === 0) {
      $(".header-1").css("background", "none");
    } else {
      $(".header-1").css("background", "#182029");
    }
    if (currentScroll > lastScrollTop) {
      $(".header-1").removeClass("header-opacity1").addClass("header-opacity");
    } else {
      $(".header-1").removeClass("header-opacity").addClass("header-opacity1");
    }

    lastScrollTop = currentScroll;
  });

  $(".section3-circle-ul li a").on("click", function (event) {
    var targetDiv = $(this).attr("target");

    $(".section-3-1-three-1").removeClass("show-animation").hide();
    $(targetDiv).addClass("show-animation"); //
  });
});
