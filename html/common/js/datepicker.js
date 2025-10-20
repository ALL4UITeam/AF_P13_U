jQuery(function($){
	// var datepicker = $("#datepicker");
	if(!$.datepicker) return false;

	var datepickerInit = {
		dateFormat: 'yy-mm-dd',
		prevText: '이전 달',
		nextText: '다음 달',
		monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
		monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
		dayNames: ['일', '월', '화', '수', '목', '금', '토'],
		dayNamesShort: ['일', '월', '화', '수', '목', '금', '토'],
		dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
		showMonthAfterYear: true,
		changeYear: false,
		yearSuffix: '년',
		beforeShow: function () {
			$('#ui-datepicker-div').removeClass('month_selector');
		}
	}

	var dateInit = function(){
		$.datepicker.setDefaults(datepickerInit);
	}

	var dateRange = function(){
		var dateRangSet = $('.cs-datepicker-set');
		dateRangSet.each(function(){
			var row = $(this);
			var from = row.find('.js__date-from');
			var to = row.find('.js__date-to');

			// from.datepicker("setDate",new Date());
			// to.datepicker("setDate","+ 1w");

			from.datepicker({
			}).on( "change", function() {
				to.datepicker( "option", "minDate", getDateRang( this ) );
			});

			to.datepicker({
			}).on( "change", function() {
				from.datepicker( "option", "maxDate", getDateRang( this ) );
			});

		});
	}

	function getDateRang( element ) {
		var date;
		try {
			date = $.datepicker.parseDate( "yy-mm-dd", element.value );
		} catch( error ) {
			date = null;
		}

		return date;
	}

	
	var init = function(){
		//datepicker 한글설정
		dateInit();

		$('.cs-input-date').attr('autocomplete', 'off');

		var dateInputs = $('.cs-input-date');

		dateInputs.each(function(){
			var input = $(this);
			var opt;
			var today = new Date();

			userSetting = $(this).data();

			var opt = {
				optslectmonth: false,	
			}

			$.extend(opt, userSetting);

			// 사용자 옵션설정
			datepickerOpt = {
				changeMonth: true,
				changeYear: true,
				yearRange: 'c-100:c+5',
			}

			var errorCounter = 0;
			if(userSetting.optrange){
				errorCounter++;
				datepickerOpt.yearRange = userSetting.optrange;
			}

			if(userSetting.optrangetype == 'birth'){
				errorCounter++;
				datepickerOpt.yearRange = 'c-100:c';
			}

			if(errorCounter > 1){
				//console.error("data-optrange, data-optrangetype 하나만사용가능합니다", this);
				return false;
			}

			//월만 셀렉트할경우
			if(opt.optslectmonth == true){
				var monthSelectorOpt = {
					dateFormat: 'yy-mm',
					showButtonPanel: true,
					closeText: "선택",
					currentText: "이번달",
					
					onClose: function(){
						function isDonePressed() {
							return ($('#ui-datepicker-div').html().indexOf('ui-datepicker-close ui-state-default ui-priority-primary ui-corner-all ui-state-hover') > -1);
						}
						if (isDonePressed()){
							var monthElm = $("#ui-datepicker-div .ui-datepicker-month");
							var yearElm = $("#ui-datepicker-div .ui-datepicker-year");
							var month;
							var year;

							if(monthElm[0].nodeName == 'select' || monthElm[0].nodeName == 'SELECT'){
								var month = monthElm.find('option:selected').val();
							}else{
								var month = Number(monthElm.text().replace(/[^0-9]/g,'')) - 1;
							}

							if(yearElm[0].nodeName == 'select' || yearElm[0].nodeName == 'SELECT'){
								var year = Number(yearElm.find('option:selected').val());
							}else{
								var year = Number(yearElm.text().replace(/[^0-9]/g,'')) - 1;
							}
							
							month = month < 10 ? '0' + month : month;
							input.datepicker( "option", "defaultDate", new Date(year, month, 1) );
							input.datepicker("setDate",new Date(year, month, 1));
						}
					},
					beforeShow: function () {
						$('#ui-datepicker-div').addClass('month_selector');
						var selectDate = input.val().split("-");
						var year = Number(selectDate[0]);
						var month = Number(selectDate[1]) - 1;
						if(input.val()){
							input.datepicker( "option", "defaultDate", new Date(year, month, 1) );
							var valMonth = month + 1;
							valMonth = valMonth < 10 ? '0'+valMonth: valMonth;
							input.val(year+'-'+ valMonth);
						}
					}
				};

				input.datepicker($.extend(datepickerOpt,monthSelectorOpt));
				return;
			}

			function calcYear(y){
				if(y.indexOf('-') > -1){
					return today.getFullYear() - Number(y.split('-')[1]);
				}else if(y.indexOf('+') > -1){
					return today.getFullYear() + Number(y.split('+')[1]);
				}else if(y =='today'){
					return today.getFullYear();
				}

			}

			if(opt['optYearpoint'] && opt['optYearrange']){
				datepickerOpt.yearRange = calcYear(opt['optYearrange'].split(':')[0]) + ':' + calcYear(opt['optYearrange'].split(':')[1])
			}else if(opt['optYearrange']){
				datepickerOpt.yearRange = opt.optYearrange;
			}

			input.datepicker(datepickerOpt);
		});

			// $('.cs-input-date').datepicker({
			// 	changeMonth: false,
			// 	changeYear: false,
			// });

		dateRange();
	}
	
	init();

	getDate = function(date){
		if(!date) date = new Date();
		var y = date.getFullYear();
				m = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1;
				d = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
				return y + '-' + m + '-' + d;
	}
});

// var uiDatePickerInit = function(){
// 	jQuery(function(){
		
// 	});	
// }