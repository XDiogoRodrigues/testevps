$('.btn').css({'padding': '10px', 'font-size': '20px',  'border-radius': '3px'})

$('.btn').click(function(){
    console.log($('.title').css('color'))
    if($('.title').css('color') == 'rgb(0, 0, 0)'){
        $('.title').css('color', 'blue')
    }else{
        $('.title').css('color', 'rgb(0, 0, 0')
    }
})


