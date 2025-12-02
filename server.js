// Intro to Express Lab


// 1. Be Polite, Greet the User
// Task: Create a route that responds to URLs like /greetings/<username-parameter>

const express = require('express');
const app = express();

app.get('/greetings/:username', (req, res) => {
    const username = req.params.username;
    res.send(`<h1>What a delight it is to see you once more, ${username}!!!</h1>`);
});


// 2. Rolling the Dice
// Task: Set up a route to handle URLs following the pattern /roll/<number-parameter>

app.get('/roll/:number', (req, res) => {
    const number = Number(req.params.number);
    
    // Validation: If the parameter is not a number, respond with “You must specify a number.”
    // If a valid number is provided, respond with a random whole number between 0 and the given number.
   
    if (Number.isNaN(number)) {
        res.send(`<h1>You must specify a number.</h1>`);
    } else {
        res.send(`<h1>You rolled ${Math.floor(Math.random() * (number + 1))}.</h1>`);
    }
});


// 3. I Want THAT One!
// Task: Create a route for URLs like /collectibles/<index-parameter>

app.get('/collectibles/:index', (req, res) => {
    
    const collectibles = [
        { name: 'shiny ball', price: 5.95 },
        { name: 'autographed picture of a dog', price: 10 },
        { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
    ];
    
    const index = req.params.index;
    
    // Validation: If the index does not correspond to an item in the array, respond with “This item is not yet in stock. Check back soon!”
    // Response: Should describe the item at the given index.

    if (!collectibles[index]) {
        res.send(`<h1>This item is not yet in stock. Check back soon!</h1>`);
    } else {
        res.send(`<h1>So, you want the ${collectibles[index].name}? For ${collectibles[index].price}, it can be yours!</h1>`);
    }
});

 
// 4. Filter Shoes by Query Parameters
// Task: Create a route /shoes that filters the list of shoes based on query parameters.

app.get('/shoes', (req, res) => {
    const shoes = [
        { name: "Birkenstocks", price: 50, type: "sandal" },
        { name: "Air Jordans", price: 500, type: "sneaker" },
        { name: "Air Mahomeses", price: 501, type: "sneaker" },
        { name: "Utility Boots", price: 20, type: "boot" },
        { name: "Velcro Sandals", price: 15, type: "sandal" },
        { name: "Jet Boots", price: 1000, type: "boot" },
        { name: "Fifty-Inch Heels", price: 175, type: "heel" }
    ];

    const minPrice = Number(req.query["min-price"]);  // Using square brackets because of the hyphen
    const maxPrice = Number(req.query["max-price"]);  
    const type = req.query.type;

    let output = shoes;

    // Check if only valid numbers are used for filtering, and use the .filter() method 

    if (!isNaN(minPrice)) {
        output = output.filter((shoe) => shoe.price >= minPrice);
    }
    if (!isNaN(maxPrice)) {
        output = output.filter((shoe) => shoe.price <= maxPrice);
    }
    if (type) {
        output = output.filter((shoe) => shoe.type === type);
    }

    // Sending the response with the filtered results
    res.send(output);
});


// Listen for requests on port 3000
app.listen(3000, () => {
    console.log('Listening on port 3000')
});