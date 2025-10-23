const express = require('express');  //we're starting off by setting up express
const app = express();
app.set('view engine', 'ejs'); // this line of code makes it so we can use can use ejs syntax and pass data to pages

const restaurant = {
  name: 'The Green Byte Bistro',
  isOpen: true,
  address: '742 Evergreen Rd, Mapleview, OS 45502',
  phone: '555-321-9876',
  menu: [
    { 
      id: 1,
      name: 'Quantum Quinoa Mushroom Burger',
      price: 13.00,
      rating: 4,
      category: 'mains',
      details: 'A vegetarian burger made with a quinoa and mushroom patty, it will take you to another realm.'
    },
    { 
      id: 2,
      name: 'Binary Berry Cheesecake',
      price: 10.11,
      rating: 3,
      category: 'desserts',
      details: 'A creamy cheesecake bursting with flavor. A mix of berries in every byte.'
    },
    { 
      id: 3,
      name: 'Recursive Rigatoni',
      price: 17.00,
      rating: 5,
      category: 'mains',
      details: 'A classic rigatoni pasta dish, layered with rich tomato sauce and herbs. You\'ll keep coming back for more.'
    },
    { 
      id: 4,
      name: 'Pumpkin Pi Squared',
      price: 3.14,
      rating: 5,
      category: 'desserts',
      details: 'A delightful pumpkin dessert, squared and spiced to perfection.'
    },
    { 
      id: 5,
      name: 'Fibonacci String Bean Fries',
      price: 11.23,
      rating: 5,
      category: 'sides',
      details: 'Crispy and lightly seasoned string bean fries, served in a pattern for a fun twist.'
    }
  ]
}



//this route handler lets us use the restaurant variable in the home.ejs file
app.get('/', (req, res) => {
    res.render(`home`, {restaurant})
});


//this route handler lets use the menu variable in the menu file. since menu is an array inside te restaurant array we have to write it out as restaurant.menu
//now menu has it's own url, if we type 'localhost: 3000/menu' we can find the menu page
app.get('/menu', (req, res) => {
    res.render(`menu`, {menu: restaurant.menu})
});


// this route makes a category parameter and filter to seperate the menu items by category
// same as before each category has a page and the user can type the category type in the url
app.get('/menu/:category', (req, res) => {
    const category = req.params.category; 
    const menuItems = restaurant.menu.filter(item => item.category === category);
  res.render('category', { menuItems, category });
});


// this is for the nav, it allows the nav to be able to redirect
app.get('/mains', (req, res) => res.redirect('/menu/mains'));
app.get('/sides', (req, res) => res.redirect('/menu/sides'));
app.get('/desserts', (req, res) => res.redirect('/menu/desserts'));

app.listen(3000);
