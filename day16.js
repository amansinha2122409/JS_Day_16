function clck()
{
    let date=new Date();
    var h=date.getHours()
    var m=date.getMinutes()
    var s=date.getSeconds()

    let ampm = h >= 12 ? "PM" : 'AM'
    h = h % 12
    h = h ? h : 12
    let t= h + ":" + m + ":" + s + " " + ampm
    
    setTimeout(() => { 
        clck();
    }, 1000);
    document.getElementById("Myclck").innerHTML=t
}

clck()
function chngBg() 
{
    var e=document.getElementById("bd")
    e.style.backgroundImage="URL('Lucifer wallpaper (5).jpg')"
    e.style.backgroundSize = "1400px 800px"
    e.style.backgroundRepeat="no-repeat"
}