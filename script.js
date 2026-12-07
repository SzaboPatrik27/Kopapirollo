let cnyeresSzam = 0
let pnyeresSzam = 0
let userPoint = 0
let computerPoint = 0
let felhasznalok = ["superadmin"]
let emailek = ["superadmin@admin.hu"]
function jatek(userChoice){
let valasztasok = ["ko","papir","ollo"]
let random = Math.floor(Math.random() * 3) 
document.getElementById(`ko`).style.borderWidth = "0px"
document.getElementById(`papir`).style.borderWidth = "0px"
document.getElementById(`ollo`).style.borderWidth = "0px"



if(userChoice == "ko"){
    document.getElementById(`ko`).style.borderWidth = "5px"
}
if(userChoice == "papir"){
    document.getElementById(`papir`).style.borderWidth = "5px"
}
if(userChoice == "ollo"){
    document.getElementById(`ollo`).style.borderWidth = "5px"
}
let computerChoice = valasztasok[random]
document.getElementById("gepValasztott").src = `img/${computerChoice}.png`
console.log(computerChoice)


if((userChoice == "papir" && computerChoice =="ko")
    ||(userChoice =="ollo" && computerChoice =="papir")
    ||(userChoice =="ko" && computerChoice == "ollo")
)
{
userPoint++
document.getElementById("userPoint").innerHTML = userPoint
console.log(userPoint,computerPoint)
document.getElementById("eredmeny").innerHTML = "Eredmény:Te nyertél"
}



else if((userChoice =="papir" && computerChoice =="ollo")
    ||(userChoice =="ollo" && computerChoice =="ko")
    ||(userChoice == "ko" && computerChoice =="papir")

)
{
    computerPoint++
    document.getElementById("computerPoint").innerHTML = computerPoint
    console.log(userPoint,computerPoint)
    document.getElementById("eredmeny").innerHTML = "Eredmény:A gép nyert"
}
else{
    console.log("Döntetlen")
    document.getElementById("eredmeny").innerHTML = "Eredmény:Döntetlen"
}
if(userPoint == 10 || computerPoint == 10){
    if(userPoint == 10){
        document.getElementById("eredmeny").innerHTML = "Játék vége. Te nyertél. \nMég egy játszma?"
        document.getElementById("ko").onclick = null
        document.getElementById("papir").onclick = null
        document.getElementById("ollo").onclick = null
        pnyeresSzam++
        
    }
    else{
        document.getElementById("eredmeny").innerHTML = "Játék vége. A gép nyert. \nMég egy játszma?"
        document.getElementById("ko").onclick = null
        document.getElementById("papir").onclick = null
        document.getElementById("ollo").onclick = null
document.getElementById("cnyeresSzam")
    }

    
}

}
function ujrakezdes(){
if(ujragomb.onclick){
userPoint = 0
computerPoint = 0
document.getElementById("userPoint").innerHTML = userPoint
document.getElementById("computerPoint").innerHTML = computerPoint
document.getElementById("eredmeny").innerHTML = "Eredmény:Válassz!"
document.getElementById("ko").style.borderWidth = "0px"
document.getElementById("papir").style.borderWidth = "0px"
document.getElementById("ollo").style.borderWidth = "0px"
}
    
}
function regisztracio(){
    let felhasznalonev = document.getElementById("felhasznalo").value
    let email = document.getElementById("email").value
if(!felhasznalok.includes(felhasznalonev))
{
felhasznalok.push(felhasznalonev)
}

else if(!emailek.includes(email)){
emailek.push(email)
}
console.log(emailek)
console.log(felhasznalok)

if(document.getElementById("felhasznalo").value = "superadmin"){
    document.getElementById("felhwarning").innerHTML = "Ez a felhasználónév már foglalt"
}
else if(document.getElementById("email").value = "superadmin@admin.hu"){
    document.getElementById("emailwarning").innerHTML = "Ez az email cím már foglalt"
}
}

