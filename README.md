Restaurant Ordering Web Application

I developed a Restaurant Ordering Web Application using React.js where users must log in to access the home page. Authentication ensures that only logged-in users can view and order food items.

After login, users can:

Browse available food items

Select their preferred dishes

Place orders easily

🔧 Technical Implementation:

Context API – Used for global state management to share user authentication and order data across components without prop drilling.

useState Hook – Used to store and manage dynamic data such as user input, selected items, and order details.

Props – Used to pass data from parent components to child components efficiently.

Conditional Routing – Protected routes are implemented to restrict access to the home page unless the user is logged in.

This project demonstrates my understanding of:

React component architecture

State management

Authentication flow

Data sharing between components