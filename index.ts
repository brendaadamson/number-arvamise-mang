const number = Math.floor(Math.random() * 100) + 1;

console.log("Tere tulemast numbri arvamise mängu!");
console.log("Arva ära number vahemikus 1–100.");

let katsed = 0;

while (true) {
    const sisend = prompt("Sisesta oma pakkumine:");

    if (sisend === null) {
        break;
    }

    const pakkumine = Number(sisend);
    katsed++;

    if (pakkumine < number) {
        console.log("Liiga väike!");
    } else if (pakkumine > number) {
        console.log("Liiga suur!");
    } else if (pakkumine === number) {
        console.log("Õige! Arvasid ära " + katsed + " katsega!");
        break;
    } else {
        console.log("Palun sisesta number!");
    }
}