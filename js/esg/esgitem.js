/* Lưới KPI mở rộng: một khung đen dùng chung, đặt bằng flex `order`
   ngay sau ô cuối của hàng chứa ô đang mở. */
$(function () {
  $('.kpigrid').each(function () {
    var $grid  = $(this);
    var $items = $grid.find('.itesgindcc');
    var $panel = $grid.find('.kpipanel');
    var SHOW = 'See initiatives', HIDE = 'Hide initiatives';

    // Số cột: PC 4, mobile (<=991px) 2
    function cols() { return window.matchMedia('(max-width: 991px)').matches ? 2 : 4; }

    function place() {
      $items.each(function (i) { $(this).css('order', i * 2); });
      var $act = $items.filter('.active');
      if (!$act.length) return;
      var i = $items.index($act), c = cols();
      var rowEnd = Math.min(Math.ceil((i + 1) / c) * c, $items.length) - 1;
      $panel.css('order', rowEnd * 2 + 1);
    }

    function close($it) {
      $it.removeClass('active').attr('aria-expanded', 'false').find('.kpi-btn').text(SHOW);
    }

    function toggle($it) {
      if ($it.hasClass('active')) {
        close($it);
        $panel.stop(true).slideUp(250);
        return;
      }
      $items.each(function () { close($(this)); });
      $it.addClass('active').attr('aria-expanded', 'true').find('.kpi-btn').text(HIDE);
      $panel.stop(true).hide()
        .html('<div class="kpipanel-inner">' + $it.find('.kpi-detail').html() + '</div>');
      place();
      $panel.slideDown(250);
    }

    $items.on('click', function (e) {
      if ($(e.target).closest('a').length) return;
      toggle($(this));
    }).on('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle($(this)); }
    });

    $(window).on('resize', place);
    place();

    // Mở sẵn ô đầu tiên khi tải trang (xoá dòng này nếu muốn đóng hết)
    toggle($items.first());
  });
});
