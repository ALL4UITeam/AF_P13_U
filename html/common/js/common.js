$(function(){
  // 패밀리 사이트
  $('.toggle-family').on('click', function() {
      let CurrentStaus = ($(this).attr('title').indexOf('열림') < 1) ? "열림" : "닫힘";
      $(this).toggleClass('active')
      $(this).siblings('div').find('ul').stop().slideToggle();
      $(this).attr('title', '관련기관 ' + CurrentStaus + '')
  })

  // 자동 title 부여
  let selectedList = document.querySelectorAll('._selected');
  if(selectedList.length > 0){
    selectedList.forEach(function(arg){
      arg.setAttribute('title' , '현재페이지')
    })
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  // PC GNB
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  var gnb = function(){
    var gnblist = $('#gnb');
    var navWrap = $('.header nav');
    var container = $('.gnb_wrap .container');
    var header = $('#header.header');
    var links = $('.gnb_li1 > a');
    var links2 = $('.gnb_li2 > a');

    var init = {
      height: 80,
    }

    var getTopHeight = function(){
      var temp = 0;
      var tempElm;
      navWrap.find('.sub_ul').each(function(){
        var ul = $(this);
        if(temp < ul.find('> li').length){
          temp = ul.find('> li').length;
          tempElm = ul;
        }
      });

      if (tempElm) {
        return tempElm.outerHeight();
      }
    }

    var gnbOpen = function(){
      container.css('height', getTopHeight() + 100);
      header.addClass('gnb-active');
    }

    var gnbClose = function(){
      container.css('height', init.height);
      header.removeClass('gnb-active');
    }

    // open
    gnblist.on('mouseenter focusin', function(){
      gnbOpen();
    });

    // close
    gnblist.on('mouseleave', function(event){
      if(!header.hasClass('gnb-active-lock')) gnbClose();
    });

    gnblist.find('a').last().on('keydown',function(event){
      if(event.keyCode == 9){
        gnbClose();
      }
    });

    /**
     * click event
     * 하위메뉴가 있을 경우 하위메뉴 펼치기위한 .active 추가
     */
    // 1depth
    links.on('click', function(event){
      if(!ui.isTablet()) return;
      var clink = $(this);
      if(clink.next().find('a').length > 0){
        event.preventDefault();
        clink.parent().siblings().removeClass('active');
        clink.parent().addClass('active');
      }
    });

    // 2dpth
    links2.on('click', function(event){
      if(ui.isTablet()){
        event.preventDefault();
        var clink = $(this);
        if(clink.next().find('a').length > 0){
          event.preventDefault();
          clink.parent().siblings().removeClass('active');
          clink.parent().addClass('active');
        }
      }
    });

    return {
      getTopHeight: getTopHeight(),
      open: function(){gnbOpen()},
      close: function(){gnbClose()},
    }
  }
  gnb = gnb();

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  // MOBILE SIDE
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  var mobileSide = {};
  var gnbWrap = $('.gnb_wrap .container');
  mobileSide.open = function(){
    // dim 확인 및 추가
    if(gnbWrap.find('.monavdim').length < 1){
      var dim = $('<div class="monavdim">');

      dim.css({
      width: '100%',
      height: '100%',
      background: '#000',
      opacity: 0,
      left: 0,
      top: 0,
      position: 'fixed',
      transition: 'opacity .25s',
      });

      gnbWrap.append(dim);
    }else{
      var dim = $('.monavdim');
    }

    $('.gnb_wrap nav').css('display','flex');
    dim.css('display', 'block');
    setTimeout(function(){
      $('#header').addClass('mo-gnb-active');
      dim.css({
        opacity: .6,
      });
    },10);
  }

  mobileSide.close = function(){
    $('#header').removeClass('mo-gnb-active');
    var dim = $('.monavdim');
    dim.css({
      opacity: 0
    });
    setTimeout(function(){
      dim.css({
        'display': 'none'
      })
      $('.gnb_wrap nav').css('display','');
    }, 250);
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  // gnb toggle btn
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  $('.digital-header .toggle-menu').on('click', function(){
    if(!ui.isTablet()){
      // pc
      siteMap.open(this);
    }else{
      // mobile
      if(!$('#header').hasClass('mo-gnb-active')){
        mobileSide.open();
      }else{
        mobileSide.close();
      }
    }
  });

  // tabNav
  var tabNav = function(elm){
    var tabNav = elm;
    var tabIds = [];

    var toggleAllHidden = function(){
      $(tabIds).each(function(){
        ui.toggle(this,'close');
      });
    }

    tabNav.find('button').each(function(){
      var btn = $(this);
      tabIds.push($(this).data('id'));

      btn.on('click', function(){
        tabNav.find(' > li').removeClass('active');
        btn.parent().addClass('active');
        toggleAllHidden();
        ui.toggle(btn.data('id'),'open');
      });
    });
  }

  uiSetTabNav = function(){
    if($('[data-js=tabNav]').length > 0){
      $('[data-js=tabNav]').each(function(){
        if(!$(this).hasClass('hastabnav')){
          $(this).addClass('hastabnav');
          tabNav($(this));
        }
      });
    }
  }

  uiSetTabNav();

  // 약관
  var memgerJoinAgg = function(){
    if(('.cont-agg').length < 1) return;
    var btn = $('.cont-agg .cont-agg-togglebtn');
    btn.on('click', function(){
      var pobj = $(this).closest('.cont-agg');
      if(!pobj.hasClass('active')){
        pobj.addClass('active');
      }else{
        pobj.removeClass('active');
      }
    });
  }

  memgerJoinAgg();

  // input-box-selector
  var boxSelector = function(){
    $('.input-box-selector').each(function(){
      var label = $(this);
      var input = label.find('input');

      // 전체검사
      var allCheck = function(){
        $('.input-box-selector').each(function(){
          var label = $(this);
          var input = label.find('input');

          if(input.is(':checked')){
            label.addClass('active');
          }else{
            label.removeClass('active');
          }

        });
      }

      input.on('change', function(){
        allCheck();
      });
    });

  }

  if($('.input-box-selector').length > 0){
    boxSelector();
  }
});

// modal
var uiModal = {};
// jQuery(function() {
  // modal open
  uiModal.layout = function(opt){
    //console.log('%clayout', 'color: blue');
    var ct
    ct = {
      title: '알림',
      type: 'default',
      width: 500,
      xbtn: true,
    }

    if(opt.type && opt.type == 'alert'){
      ct = {
        title: '알림',
        type: 'default',
        width: 300,
        xbtn: 240,
      }
    }

    $.extend(ct, opt);

    var temp = `
    <div class="popup-wrap" style="max-width: ${ct.width}px">
      <div class="popup-container">
        <!-- header -->
        <div class="popup-header">
          <span class="popup-header-text">${ct.title}</span>
          <button type="button" class="popup-header-cancle" data-modal="closebtn">모달 닫기</button>
        </div>
        <!-- content -->
        <div class="popup-content">
          <!-- popup-content-wrap -->
          <div class="popup-content-wrap">
            <div class="pop-inner-con">
              ${ct.content}
            </div>
            <!-- footer -->
            <div class="popup-footer"></div>
          </div>
          <!-- popup-content-wrap -->
        </div>
      </div>
    </div>
    `;

    var modal = $(temp);

    // 타입 설정
    if(ct.type) modal.addClass('modal-type-' + ct.type);

    // 클래스 추가
    if(ct.cssClass && ct.cssClass.length > 0){
      modal.addClass(ct.cssClass.join(' '));
    }

    // x 버튼
    if(!ct.xbtn) modal.find('.popup-header-cancle').remove();

    // 높이
    if(ct.height){
      modal.find('.popup-content-wrap').css({
        'height': ct.height,
        'max-height': 'none',
    });
    }

    var modalFooter = modal.find('.popup-footer');
    // 버튼
    var btnConfirm = $('<button class="confirm-btn btn btn_primary" data-modal="closebtn">확인</button>');
    var btnCancel = $('<button class="cancle-btn btn btn_default-outline" data-modal="closebtn">취소</button>');
    if(!ct.footerBtns){
      if(ct.cancel){
        if(ct.cancel.text) btnCancel.text(ct.cancel.text);
        if(!ct.cancel.close) btnCancel.removeAttr('data-modal');
        if(ct.cancel.done) btnCancel.on('click', function(){ ct.cancel.done() });

        modalFooter.append(btnCancel);
      }

      if(ct.confirm){
        if(ct.confirm.text) btnConfirm.text(ct.confirm.text);
        if(!ct.confirm.close) btnConfirm.removeAttr('data-modal');
        if(ct.confirm.done) btnConfirm.on('click', function(){ ct.confirm.done() });

        modalFooter.append(btnConfirm);
      }

      if(!ct.confirm && !ct.cancel){
        modalFooter.append(btnConfirm);
      }
    }else if(ct.footerBtns && ct.footerBtns.length > 0){
      $.each(ct.footerBtns, function(idx,elm){
        modalFooter.append(elm);
      });
    }

    if(ct.footerBtns === false){
      modalFooter.remove();
    }

    // 아이디
    if(ct.elm){
      //console.log(modal);
      modal.attr('id',ct.elm);
    }

    return modal;
  }

  uiModal.getIndex = function(){
    var zIndex = 100000;
    $('.popup-wrap.modal-active').each(function(){
      if(zIndex < Number($(this).css('z-index'))){
        zIndex = Number($(this).css('z-index'));
      }
    });

    return zIndex+1;
  }

  uiModal.getElm = function(elmName) {
    return $('#' + elmName);
  }

  uiModal.open = function(opt, cbtn) {
    //console.error('XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
    //console.log('%cuiModal.open', 'background:blue;color:#fff');

    var modal;
    var cbtn = $(cbtn);

    if(opt.type != 'alert'){
      opt.width = !opt.width ? 1100 : opt.width;
    }
    // opt.height = !opt.height ? 560 : opt.height;

    if(uiModal.getElm(opt.elm).length > 0){
      modal = uiModal.getElm(opt.elm);
    }else{
      if(opt.content){
        modal = uiModal.layout(opt);
        $('body').append(modal);
      }
    }

    if(opt.callBack && opt.callBack.init){
      opt.callBack.init();
    }

    var pLeft;
    var pTop;

    opt.position = opt.position ? opt.position : 'center';

    if (typeof opt.position.target == 'object') {
      var clickBtn = $(opt.position.target);
      pLeft = Math.round(clickBtn.offset().left + clickBtn.outerWidth()) + 10;
      pTop = Math.round(clickBtn.offset().top);
      if (opt.position.left) {
        if(opt.position.left == 'center'){
          // (clickBtn.outerWidth() / 2)
          // (modal.outerHeight() / 2)
          pLeft = Math.round(clickBtn.offset().left + clickBtn.outerWidth() / 2 - modal.outerWidth() / 2);
        }else{
          pLeft = Math.round(clickBtn.offset().left + clickBtn.outerWidth()) + opt.position.left;
        }
      }
      if (opt.position.top) {
        pTop = Math.round(clickBtn.offset().top) + opt.position.top;
      }
    } else if (opt.position == 'center') {
      pLeft = 'calc(50% - ' + modal.outerWidth() / 2 + 'px)';
      pTop = Math.round($('html').scrollTop() + window.innerHeight/2 - modal.outerHeight() / 2);
      // pTop = 'calc(50% - ' + modal.outerHeight() / 2 +'px)';
    } else {
      pLeft = opt.position.left;
      pTop = opt.position.top;
    }

    modal.css({
      left: pLeft,
      top: pTop,
    });

    // zIndex 이벤트 추가
    modal.click(function(event){
      if(event.target.nodeName != 'BUTTON' && event.target.nodeName != 'A'){
        modal.css('z-index',uiModal.getIndex());
      }
      // if($('.newmodal').length > 0){
      //   $('.newmodal').css('z-index', uiModal.getIndex());
      //   $('.newmodal').removeClass('newmodal');
      // }
    });

    var bgBlock = $('<div data-modal="bg" style="background:rgba(0,0,0,.5);position:fixed;left:0;top:0;width:100%;height:100%;display:none;"></div>');

    // 닫기이벤트 추가
    modal.find('[data-modal=closebtn]').on('click', function(){
      uiModal.close(this, cbtn);

      if(opt.callBack && opt.callBack.close) opt.callBack.close();
      bgBlock.fadeOut();
      $('html,body').css('overflow','');
    });

    // 모달 열기
    modal.addClass('modal-active');

    if(opt.callBack && opt.callBack.before){
      opt.callBack.before();
    }

    modal.css({
      display: 'block',
      zIndex: uiModal.getIndex(250),
    });
    modal.attr('tabindex', 0);
    modal.focus();

    if(opt.callBack && opt.callBack.after){
      opt.callBack.after();
    }

    if(opt.bgBlock){
      bgBlock.css('z-index', modal.css('z-index'));
      $('html,body').css('overflow','hidden');
      modal.before(bgBlock);
      bgBlock.fadeIn(250);
    }

    $('.popup-wrap').removeClass('newmodal');
    modal.addClass('newmodal');

    // 포커스 내부에 가두기

    // 드래그설정
    if (typeof opt.drag == 'undefined' || opt.drag == true) {
      modal.draggable({
        handle: '.popup-header',
      });
      modal.find('.popup-header').css('cursor', 'move');
    } else {
      modal.find('.popup-header').css('cursor', 'default');
    }

    // XXX 테스트용
    modal.find('input[type=text], select').each(function(){
      if(!$(this).attr('title')){
        $(this).css('border', '1px solid red');
      }
    });

  // $('*').on('focus', function(){
  //   console.log('a');
  //   console.log('%c'+$(this).text(),'color:#000');
  // });
  }

  // 모달닫기
  /**
   * @param {element} elm
   */
  uiModal.close = function(elm,cbtn) {
    //console.log('%cuiModal.close', 'color:blue');
    var obj;
    //console.log(typeof elm);
    if (typeof elm == 'object') {
      obj = $(elm).closest('.modal-active');
    } else {
      obj = uiModal.getElm(elm);
    }

    // console.log(obj);

    // if(obj.length < 1){
    //   console.error('target find fail', obj);
    // }

    if(cbtn) cbtn.focus();

    if(!elm) obj = $('.modal-active');
    obj.css('display', 'none');
    obj.removeClass('modal-active');

    $('[data-modal="bg"]').fadeOut(250);
    $('html, body').css('overflow','');
  }

  uiModal.templete = function(type,text){
    //console.log('%ctemplete', 'color: red');
    var templayout;

    var alertLayout = function(icon,text){
      var output =`<div class="modal-alert-templete">
        <i class="cs-icon-${icon}">오류</i>
        <div>${text}</div>
        </div>`;
      return output;
    }

    if(type == 'alertError') templayout = alertLayout('error', text);
    if(type == 'alertAlert') templayout = alertLayout('alert', text);
    if(type == 'alertWarning') templayout = alertLayout('warning', text);
    if(type == 'alertcSuccess') templayout = alertLayout('success', text);
    if(type == 'alertInfo') templayout = alertLayout('info', text);
    return templayout;
  }
// });

var uiModalQuick = {};

/**
 * alert 간편하게 사용
 * @param {String} icon alertError, alertAlert, alertWarning, alertSuccess,alertInfo
 * @param {String} text 알림 들어갈 텍스트
 * @param {Object} cbtn 알림 닫히고 포커스
 */
uiModalQuick.alert = function(title,icon,text,cbtn){
  var opt = {
    type:'alert',
    drag: false,
    bgBlock: true,
  }
  if(title) opt.title = title;
  if(icon){
    opt.content = uiModal.templete(icon,text);
    //console.log(opt);
    uiModal.open(opt,cbtn);
  }else{
    opt.content = `<div class="modal-alert-templete">
    <div>${text}</div>
    </div>`;
    uiModal.open(opt,cbtn);
  }
}

jQuery(function(){
  var inputSearch = function(){
    if($('.cs-input-search').length > 0){
      $('.cs-input-search').find('input').on('focusin', function(){
        $(this).closest('.cs-input-search').addClass('active');
      });

      $('.cs-input-search').find('input').on('focusout', function(){
        $(this).closest('.cs-input-search').removeClass('active');
      });
    }
  }
  inputSearch();

});



ui = {};
/**
 * 드랍셀렉트박스 열기
 * @param {Object} this 클릭한 버튼
 * @param {boolean} autoClose 마우스가 나가면 자동으로 닫힘
 */
ui.dropSelector = function(btn,autoClose){
  var btn = $(btn);
  var obj = btn.closest('.cm-drop-select');
  var listWrap = obj.find('> div');
  var list = obj.find('> div > ul');

  if(autoClose == undefined){
    var autoClose = true;
  }else{
    var autoClose = autoClose;
  }

  if(!obj.hasClass('active')){
    toggleOpen();
    obj.addClass('active');

    //event add
    if(!obj.data('dropSelectorEvent')){
      if(autoClose){
        obj.on('mouseleave', function(){
          ui.dropSelectorClose(obj);
        });
      }

      obj.data('dropSelectorEvent', true);
    }
  }else{
    ui.dropSelectorClose(obj);
  }

  function toggleOpen(){
    list.css({
      display: 'block',
      visibility: 'hidden',
    });
    list.css({
      visibility: '',
    });

    setTimeout(function(){
      obj.addClass('active-motion');
      listWrap.css({
        height: list.outerHeight(),
      })
    },5);
  }
}


ui.writePage = function(){
  jQuery(function(){
    var elm = `<div class="write-warning">
        <div>
          <i class="cs-icon-warning"></i>
          <div class="write-warning_text">
            현재페이지는 <b>PC화면</b>에서<br>이용이가능합니다.<br>
            화면을 키워주세요.
          </div>
        </div>
      </div>`;

    $('.lay-container .container').append($(elm));
    $('.lay-container').addClass('write-ban')


    // var writeWarning = function(){
    // if($('.write-warning').length < 1) return;
    var item = $('.write-warning').find('> div');
    $(window).scroll(function(){
      item.css('top',$('html').scrollTop());
    });

    item.css('top',$('html').scrollTop());
    // }
    // writeWarning();
  });
}

/**
 * 드랍셀렉트박스 닫기
 * @param {Object} this 클릭한 버튼
 */
ui.dropSelectorClose = function(obj){
  obj.removeClass('active');
  list = obj.find('>div>ul');
  listWrap = obj.find('>div');

  list.css({
    visibility: '',
  });

  listWrap.css({
    height: 0,
  });

  setTimeout(function(){
    obj.removeClass('active-motion');
    list.css({
      display: 'block',
      visibility: 'hidden',
    });
  },255);
}

/**
 * 토글
 * @param {String} toggleID 토글될 element의 data-toggle-id
 * @param {String} action open || close
 */
ui.toggle = function(toggleID, action, btn, opt){
  // toggle-group ??? 해당기능을 만들어야하는가?? 모르겟네..
  // toggle-id
  var elm = $('[data-toggle-id=' + toggleID + ']');
  var btn = $(btn);

  if(action){
    if(action == 'open'){
      btn.addClass('active');
      elm.removeClass('toggle-hidden');
    }else if(action == 'close'){
      btn.removeClass('active');
      elm.addClass('toggle-hidden');
    }else{
    }
  }else{
    if(!elm.hasClass('toggle-hidden')){
      if(opt.ani) elm.stop().slideUp(250);
      btn.removeClass('active');
      elm.addClass('toggle-hidden');
    }else{
      if(opt.ani) elm.stop().slideDown(250);
      btn.addClass('active');
      elm.removeClass('toggle-hidden');
    }
  }
}

ui.processToggle = function(t){
  var btn = $(t);
  var detail = btn.closest('.cont-process-detail');
  var view = detail.find('.cont-process_view');

  //console.log(view);

  if(!detail.hasClass('active')){
    detail.addClass('active');
    btn.find('span').text('상세접기');

    view.css('display','none');
    view.stop().slideDown();

    $('html').animate({
      scrollTop: Math.trunc(detail.offset().top) - 20,
    }, function(){
      detail.attr('tabindex',0);
      detail.focus();
    });
  }else{
    detail.removeClass('active');
    btn.find('span').text('상세보기');
    view.css('display','block');
    view.stop().slideUp();
    $('html').animate({
      // scrollTop: Math.trunc(btn.offset().top) - 20,
      scrollTop: Math.trunc(detail.offset().top) - 20,
    });
  }
}

/**
 * pgae loader
 */
ui.loader = function(type){
  var elm = `<div class="cm-loader">
    <div class="cm-loader_inner">
      <i class="loader-icon"></i>
      <div>로딩중입니다.</div>
    </div>
  </div>`;

  elm = $(elm);
  var type = type ? type :  'open';

  if(type == 'open'){
    CommUtils.showLoading();
  }else if(type == 'close'){
    CommUtils.closeLoading();
  }
}


/**
 * 테블릿 인지 검사
 * @returns true || false
 */
ui.isTablet = function(){
  var w = $(window).outerWidth();
  if(w > 1000) return false;
  return true;
}


/**
 * 모바일인지 검사
 * @returns true || false
 */
ui.isMobile = function(){
  var w = $(window).outerWidth();
  if(w > 760) return true;
  return false;
}


/**
   * site map
   */
var siteMap = {};
siteMap.init = function(){}
siteMap._elm;
siteMap._clickBtn;
siteMap.create = function(){
  if($('.lay-sitemap').length > 0) return;
  var layout = `<div class="lay-sitemap">
  <div class="lay-sitemap-inner">
    <div class="lay-sitemap_header">
      <div class="container">
        <h2>사이트맵</h2>
        <button type="button" class="lay-sitemap_close" data-id="sitemap_close">닫기</button>
      </div>
    </div>
    <div class="lay-sitemap_cont">
      <div class="container">
        <div class="lay-sitemap_quick" data-id="sitemap_quick"></div>
        <div class="lay-sitemap_gnb" data-id="sitemap_gnb"></div>
      </div>
    </div>
  </div>
  </div>`;

  this.elm = $(layout);
  var elm = this.elm;

  var gnb = $('#gnb');
  var sGnb = gnb.clone();
  var sitemapGnb = elm.find('[data-id=sitemap_gnb]');
  sGnb.removeAttr('id');

  // 사이트맵 루프
  sGnb.find('a').last().on('keydown', function(event){
    if(event.keyCode == 9 && !event.shiftKey){
      event.preventDefault();
      elm.find('[data-id=sitemap_close]').focus();
    }
  });

  elm.find('[data-id=sitemap_close]').on('keydown', function(event){
    if(event.keyCode == 9 && event.shiftKey == true){
      event.preventDefault();
      sGnb.find('a').last().focus();
    }
  });

  // 사이트맵 추가
  sitemapGnb.append(sGnb);


  // 상단 퀵메뉴 생성
  var div = [];
  sGnb.find('.gnb_li1 > a').each(function(){
    var btn = $('<button type="button">'+ $(this).text() +'</button>');
    // 퀵메뉴 이벤트
    btn.on('click', function(){
      var idx = $(this).index();
      var tBtn = $(this);

      tBtn.addClass('active');
      tBtn.siblings().removeClass('active');

      sitemapGnb.find('> ul > li').removeClass('active');
      sitemapGnb.find('> ul > li').eq(idx).addClass('active');
    });
    div.push(btn);
  });

  var quick = elm.find('[data-id=sitemap_quick]');
  quick.html(div);

  var closeBtn = elm.find('[data-id=sitemap_close]');
  closeBtn.on('click', function(){
    siteMap.close();
  });

  $('body').append(elm);
}

/**
 *
 * @param {Object} btn 클릭한 버튼 this
 */
siteMap.open = function(btn){
  siteMap.create();
  this._clickBtn = btn;
  this.elm.fadeIn();
  this.elm.find('[data-id=sitemap_close]').focus();
  $('html,body').css('overflow','hidden');
}

siteMap.close = function(){
  this.elm.fadeOut();
  $('html,body').css('overflow','');
  //console.log(this._clickBtn);
  $(this._clickBtn).focus();
}

var uiBookMarkOpen = function(t, elm, type,event){
  var modal = $('#'+elm);
  var clickBtn = $(t);
  var pLeft = Math.round(clickBtn.offset().left + clickBtn.outerWidth() / 2 - modal.outerWidth() / 2);
  var pTop = Math.round(clickBtn.offset().top) + clickBtn.outerHeight();
  var modalCont = modal.find('.minimodal-inner');

  event.stopPropagation();

  if(type != 'mobile'){
    modal.css({
      left: pLeft,
      top: pTop + 20,
    });
  }else if(type == 'mobile'){
    modal.css({
      top: pTop + 10,
    });
  }


  $('#workbookmark, #bookmark').removeClass('modal-active');
  if(clickBtn.hasClass('active')){
    modal.removeClass('modal-active');
    clickBtn.removeClass('active')

  }else{
    clickBtn.siblings().removeClass('active');
    modal.addClass('modal-active');
    modal.on('click', function(event){
      event.stopPropagation();
    });
    modalCont.attr('tabindex','0').focus();
    clickBtn.addClass('active');

    // 닫기
    $('[data-modal="closebtn"]').off('click');
    $('[data-modal="closebtn"]').on('click',function(){
      modal.removeClass('modal-active');
      clickBtn.focus();
      clickBtn.removeClass('active');
    });

    $('.modal-foucsout').off('focusin');
    $('.modal-foucsout').on('focusin', function(){
      modalCont.attr('tabindex','0').focus();
    });
  }
}

$('html, body').on('click', function(){
  $('#workbookmark, #bookmark').removeClass('modal-active');
});
