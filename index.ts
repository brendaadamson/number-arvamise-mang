console.log("Tere tulemast numbri arvamise mängu!");

let maksimumarv: number | null = null;

while (maksimumarv === null) {
    const sisend = prompt("Vali maksimumarv (täisarv, mis on suurem kui 1):");

    if (sisend === null) {
        break;
    }

    const sisestatudMaksimumarv = Number(sisend);

    if (Number.isInteger(sisestatudMaksimumarv) && sisestatudMaksimumarv > 1) {
        maksimumarv = sisestatudMaksimumarv;
    } else {
        console.log("Palun sisesta täisarv, mis on suurem kui 1!");
    }
}

if (maksimumarv !== null) {
    const number = Math.floor(Math.random() * maksimumarv) + 1;
    console.log("Arva ära number vahemikus 1–" + maksimumarv + ".");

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
}