const buy = document.getElementById('buy');

buy.addEventListener('click',()=>{
    console.log('клик по кнопке "купить"');
});

console.log('скрипт закончился');

//Способ 2:совйство on<событие>
buy.onclick = () => console.log('onclick 1');
buy.onclick = () => console.log('onclick 2'); //перезапишет первый

//способ 3(устаревший): атрибут в HTML <button onclick="...">
buy.setAttribute('onlick', "console.log('атрибут onclick')");