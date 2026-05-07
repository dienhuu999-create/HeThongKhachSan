$(document).ready(function () {
  let itemwidth = $(".card").outerWidth(true);
  let count = 0;
  let n = 2;
  function nextslide() {
    if (!$(".list").is(":animated")) {
      if (count == n) {
        count = 0;
        $(".list").animate(
          {
            scrollLeft: 0,
          },
          400,
        );
      } else {
        $(".list").animate(
          {
            scrollLeft: "+=" + (itemwidth + 20),
          },
          400,
        );
        count++;
      }
    }
  }
  $(".right").click(nextslide);
  setInterval(nextslide, 3000);

  $(".left").click(function (e) {
    if (count == 0) {
      $(".list").animate(
        {
          scrollLeft: "+=" + (itemwidth + 20) * 3,
        },
        400,
      );
      count = n;
    } else {
      $(".list").animate(
        {
          scrollLeft: "-=" + (itemwidth + 20),
        },
        400,
      );
      count--;
    }
  });
});
$(".crs").hover(
  function () {
    clearInterval(auto);
  },
  function () {
    auto = setInterval(nextslide, 3000);
  },
);
