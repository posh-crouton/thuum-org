// JavaScript Document

$(document).ready(function(){
	
	/*==================
	* Hamburger menu
	*===================*/
	
	$(".hamburger").click(function(e){
		$(".mobile-nav").slideToggle(250);
	});
	
	
	/*==================
	* Draw game thumbnails
	*===================*/
	
	$("canvas.thumbnail").each(function(index, value){
		var canvas = $(this).get(0);
		
		canvas.width = $(this).width();
		canvas.height = $(this).height();
		
		var tileSize = canvas.width / 15;
		
		var ctx = canvas.getContext('2d');
		ctx.fillStyle = '#ada47a';
		
		var data = $(this).attr('data').split('');
		
		for(var i = 0; i < data.length; i++){
			var x = (i % 15) * tileSize;
			var y = Math.floor(i / 15) * tileSize;
			
			if(data[i] == 1){
				ctx.fillRect(x,y,tileSize,tileSize);	
			}
		}
	});
	
	
	
});