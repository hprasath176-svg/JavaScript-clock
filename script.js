
function clock(){
    let time= new Date()
    let hr=time.getHours()
    let min=time.getMinutes()
    let sec=time.getSeconds()
    let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    let day = days[time.getDay()];
    let months=["January","February","March","April","May","June","July","August","September","October","November","December"];
    let month=months[time.getMonth()]
    if(hr>12){
        hr=hr-12
        document.getElementById("ampm").innerHTML="PM"
    }
    document.getElementById("hour").innerHTML=zero(hr);
    document.getElementById("minutes").innerHTML=zero(min);
    document.getElementById("seconds").innerHTML=zero(sec);
    document.getElementById("day").innerHTML=day;
    document.getElementById("month").innerHTML=month;
}
function zero(n){
    return n<10?"0"+n:n;
}
 setInterval(clock,500)
