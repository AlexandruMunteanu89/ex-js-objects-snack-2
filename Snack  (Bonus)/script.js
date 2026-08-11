//Crea una funzione che permette la copia profonda (deep copy) di un oggetto, che copia anche i suoi metodi (proprietà che contengono funzioni). Usa l’oggetto di Code Question 6 come test.

// ⚠️ Serve usare una funzione ricorsiva!
const chef = {
    name: "Chef Hyur",
    age: 29,
    makeBurger: (num = 1) => {
        console.log(`Ecco ${num} hamburger per te!`);
    },
    restaurant: {
        name: "Hyur's Burgers",
        welcomeClient: () => {
            console.log("Benvenuto!");
        },
        address: {
            street: 'Main Street',
            number: 123,
            showAddress: () => {
                console.log("Main Street 123");
            }
        },
        isOpen: true,
    }
}

function deepCopy(oggetto){
    if(typeof oggetto !== 'object'){
        return oggetto;
    }
    const copy = {};
    for(const key in oggetto){
        const value = oggetto[key];
        if(typeof value !== 'object'){
            copy[key] = value;
        }else{
            copy[key] = deepCopy(value);
        }
    }
    return copy;
}

const chefCopia = deepCopy(chef);
console.log(chefCopia);
