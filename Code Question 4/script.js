const chef = {
    name: "Chef Hyur",
    age: 29,
    makeBurger: (num = 1) => {
        console.log(`Ecco ${num} hamburger per te!`);
    },
}

const chefClon = {...chef};
chefClon.makeBurger(2);

// Qual è il metodo migliore per clonare l’oggetto chef, e perché?  il metodo migliore per clonare l’oggetto chef e lo SPREAD, perché fa shallow copy, le funzioni vengono copiate per riferimento 


const restaurant = {
    name: "Hyur's Burgers",
    address: {
        street: 'Main Street',
        number: 123,
    },
    openingDate: new Date(2025, 3, 11),
    isOpen: false,
};
const restaurantClone = structuredClone(restaurant);
console.log(restaurantClone);

// Qual è il metodo migliore per clonare l’oggetto restaurant, e perché? Il metodo migliore per clonare l’oggetto restaurant e structuredClone, perché nel restaurant ci sono solo dati + Date