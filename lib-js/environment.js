  crazy74.lang.init('ru', {"date": {
		"now": "сейчас",
		"today": "сегодня",
		"yesterday": "вчера",
		"before_yesterday": "позавчера",
		"tomorrow": "завтра",
		"aftertomorrow": "послезавтра",
		"neverdate": "никогда",
		"just_now": "только что",
		"ago": "назад",
		"locale_format": "j M Y",
		"locale_format_with_time": "j.m.Y H:i",
		"locale_format_short": "j.m.y",
		"locale_format_short_with_time": "j.m.y H:i",
		"monthsformat": [
			"января", "февраля", "марта", "апреля", "мая", "июня",
			"июля", "августа", "сентября", "октября", "ноября", "декабря"
		],
		"units": {
			"second": ["секунду", "секунды", "секунд"],
			"minute": ["минуту", "минуты", "минут"],
			"hour": ["час", "часа", "часов"],
			"day": ["день", "дня", "дней"]
		},
		"days_short": ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
		"months": ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"]
	}});
crazy74.onPageReady(function(){
  console.log('onPageReady');
  $('[data-date]').each(function(){
    $(this).SmartTime($(this).attr('data-date'),{withTime:false, short: false});
    //$(this).SmartTime('2026-11-18 00:00:00',{withTime:false, short: false});
  });
});