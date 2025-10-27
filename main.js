let random = Math.floor(Math.random()*10)

let maxUrinish = 3

alert("O'yinga xush kelibsiz. 1 dan 10 gacha sonni topishingiz kerak boladi sizda 3 ta urinish bor")

while(maxUrinish >0){
    
    let  son = prompt(`1 dan 10 gacha raqam kiriting (sizda $
        {maxUrinish} urinish bor)`)
    maxUrinish --
    console.log(son);
}
son = Number(son)
if (isNaN(son) || son < 1 || son > 10){
    alert("‼Siz 1 dan 10 gacha raqam kiritmadindiz!!!")
    continue //davom etish
}


else if(random ==son){
    alert("Siz g'aleba qozondingiz" )
    
}

else if(maxUrinish ==0){
    alert('Siz yutqazdingiz' )
    break //sindirish
}



// console.log(son);