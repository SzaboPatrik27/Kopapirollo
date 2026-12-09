let bejelentkezve = false
let cnyeresSzam = 0
let pnyeresSzam = 0
let userPoint = 0
let computerPoint = 0
let felhasznaloNev = ""
let felhasznalok = ["superadmin"]
let emailek = ["superadmin@admin.hu"]

function jatek(userChoice) {
    if (bejelentkezve == false) {
        return
    }

    let valasztasok = ["ko", "papir", "ollo"]
    let random = Math.floor(Math.random() * 3)
    document.getElementById(`ko`).style.borderWidth = "0px"
    document.getElementById(`papir`).style.borderWidth = "0px"
    document.getElementById(`ollo`).style.borderWidth = "0px"



    if (userChoice == "ko") {
        document.getElementById(`ko`).style.borderWidth = "5px"
    }
    if (userChoice == "papir") {
        document.getElementById(`papir`).style.borderWidth = "5px"
    }
    if (userChoice == "ollo") {
        document.getElementById(`ollo`).style.borderWidth = "5px"
    }
    let computerChoice = valasztasok[random]
    document.getElementById("gepValasztott").src = `img/${computerChoice}.png`
    console.log(computerChoice)


    if ((userChoice == "papir" && computerChoice == "ko")
        || (userChoice == "ollo" && computerChoice == "papir")
        || (userChoice == "ko" && computerChoice == "ollo")
    ) {
        userPoint++
        document.getElementById("userPoint").innerHTML = userPoint
        console.log(userPoint, computerPoint)
        document.getElementById("eredmeny").innerHTML = "Eredmény:Te nyertél"
    }



    else if ((userChoice == "papir" && computerChoice == "ollo")
        || (userChoice == "ollo" && computerChoice == "ko")
        || (userChoice == "ko" && computerChoice == "papir")

    ) {
        computerPoint++
        document.getElementById("computerPoint").innerHTML = computerPoint
        console.log(userPoint, computerPoint)
        document.getElementById("eredmeny").innerHTML = "Eredmény:A gép nyert"
    }
    else {
        console.log("Döntetlen")
        document.getElementById("eredmeny").innerHTML = "Eredmény:Döntetlen"
    }
    if (userPoint == 10 || computerPoint == 10) {
        if (userPoint == 10) {
            document.getElementById("eredmeny").innerHTML = "Játék vége. " + felhasznaloNev +  " nyert. \nMég egy játszma?"
            document.getElementById("ko").onclick = null
            document.getElementById("papir").onclick = null
            document.getElementById("ollo").onclick = null
            pnyeresSzam++
document.getElementById("pnyeresSzam").innerHTML = pnyeresSzam

        }
        else {
            document.getElementById("eredmeny").innerHTML = "Játék vége. A gép nyert. \nMég egy játszma?"
            document.getElementById("ko").onclick = null
            document.getElementById("papir").onclick = null
            document.getElementById("ollo").onclick = null
            cnyeresSzam++
document.getElementById("cnyeresSzam").innerHTML = cnyeresSzam
        }


    }

}
function ujrakezdes() {
    userPoint = 0
    computerPoint = 0

    document.getElementById("userPoint").innerHTML = userPoint
    document.getElementById("computerPoint").innerHTML = computerPoint
    document.getElementById("eredmeny").innerHTML = "Eredmény: Válassz!"

    document.getElementById("ko").style.borderWidth = "0px"
    document.getElementById("papir").style.borderWidth = "0px"
    document.getElementById("ollo").style.borderWidth = "0px"

    document.getElementById("ko").onclick = () => jatek("ko")
    document.getElementById("papir").onclick = () => jatek("papir")
    document.getElementById("ollo").onclick = () => jatek("ollo")
}


function regisztracio() {
    let felhasznalonev = document.getElementById("felhasznalo").value
    let email = document.getElementById("email").value

        if (felhasznalok.includes(felhasznalonev)) {
        document.getElementById("felhwarning").innerHTML = "Ez a felhasználónév már foglalt"
    }
        else{
            document.getElementById("felhwarning").innerHTML = ""
        }

    if (emailek.includes(email)) {
        document.getElementById("emailwarning").innerHTML = "Ez az email cím már foglalt"
    }
    else{
        document.getElementById("emailwarning").innerHTML = ""
    }

    if (felhasznalok.includes(felhasznalonev) || emailek.includes(email)) {
        document.getElementById("siker").innerHTML = ""
        return
    }
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
        document.getElementById("emailwarning").innerHTML = "Rossz email formátum!"
        return
    }
    


    felhasznalok.push(felhasznalonev)
    emailek.push(email)
    document.getElementById("siker").innerHTML = "Sikeres regisztráció!"


}
function bejelentkezes() {
    felhasznaloNev = document.getElementById("felhasznalo").value
    let email = document.getElementById("email").value.trim()
    

    let index = felhasznalok.indexOf(felhasznaloNev)

    if (index != -1 && emailek[index] == email) {
        bejelentkezve = true

        document.getElementById("regisztralas").style.display = "none"
        document.getElementById("jatekform").style.display = "block"
    }
    else {
        document.getElementById("siker").innerHTML = "Hibás felhasználónév vagy email!"
    }
}

    



