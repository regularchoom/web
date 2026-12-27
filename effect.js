$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});

$('document').ready(function(){
	function positionBalloons() {
		var winW = $(window).width();
		var vw = winW / 2;
		// Keep all 7 balloons ("🎉 S A Y A N 🎂") symmetrically centered
		var step = Math.min(100, Math.max(46, (winW - 110) / 7));
		var totalWidth = (6 * step) + 100;
		var startLeft = vw - (totalWidth / 2);

		for (var i = 1; i <= 7; i++) {
			$('#b' + i + i).css('bottom', 'auto').animate({ top: 240, left: startLeft + (i - 1) * step }, 500);
		}
	}

	$(window).resize(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		if ($('#b11').length) {
			positionBalloons();
		}
	});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});

	$('#play').click(function(){
		var audio = $('.song')[0];
		audio.play();
		$('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('background-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	function floatBalloon(selector) {
		var maxLeft = Math.max(200, $(window).width() - 120);
		var randleft = maxLeft * Math.random();
		var randtop = 500 * Math.random();
		$(selector).animate({ left: randleft, bottom: randtop }, 10000, function(){
			floatBalloon(selector);
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({ top: -500 }, 8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		for (var i = 1; i <= 7; i++) {
			floatBalloon('#b' + i);
		}

		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

	$('#wish_message').click(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		for (var i = 1; i <= 7; i++) {
			$('#b' + i).attr('id', 'b' + i + i);
		}
		positionBalloons();
		$('.balloons').css('opacity', '0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});

	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});

		var messages = $('.message p');
		var total = messages.length;

		function msgLoop(index) {
			messages.eq(index).fadeOut('slow').delay(300).promise().done(function(){
				var next = index + 1;
				if (next < total) {
					var hold = (next === total - 1) ? 2800 : 1100;
					messages.eq(next).fadeIn('slow').delay(hold).promise().done(function(){
						msgLoop(next);
					});
				} else {
					$('.cake').fadeIn('fast');
				}
			});
		}

		messages.eq(0).fadeIn('slow').delay(1100).promise().done(function(){
			msgLoop(0);
		});
	});
});
