# CS208 Full Stack Final Project - Donut Shop Application

- Name: Peyton Berryhill
- GitHub: (https://github.com/Pberry07/CS-208-Final-Project.git)
- Term: Fall 2026

## Project Description

This is my full-stack application for CS208, built with node.js. I built a web
application for a small donut shop that allows users to view the resturants menu and acces online ordering services like DoorDash through link. The application uses Express for the backend and MariaDB (MySQL) for the
database. Please read the following instructions carefully because some of the
setup only needs to be done once.

## Install the Database

To set up the database, run the `install_db.sh` script in the setup_scripts
directory. This script will install MariaDB and start the server running. You
only need to run this script once per Codespace.

```bash
./setup_scripts/install_db.sh
```

Use the following for questions that the script asks:
- Current passwirs is none so just press enter
- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Set the password to 12345
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y

## Create the Database Tables

Create the initial tables by running the following command:

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```

## Install Dependencies

Install the required dependencies using npm:

```bash
npm install
```

## Run the Application

Start the application using the following command:

```bash
npm start
```

## Access the Application

On Codespaces, you can access the application by forwarding port 3000. Open the
forwarded port in your browser to view the application.

## Design Decisions 

One decision I made was to put the other pages' links in a header so you could access them from anywhere and so the design would be consistent across the pages. 

Another decision was that I wanted a background for the links to make it look like a real header and not information on the webpage; I referred to the brand guide and decided to use Cool Gray for the light mode and Saffron for dark mode.

The final decision I made was how much of the menu to include, and I decided to include the whole menu because it was the only document other than the brand guide I included; I thought it would be best to include it all for two reasons. The first one was to show the company what a full page would look like, and secondly to save me time when I do the text for every webpage. 

## Edge Cases

The only place where you can get errors is on the comments page because the others are just simple HTML files; they don't need anything else, whereas comments need the SQL database. If, for some reason, the database does not exist, the comments webpage will redirect you to the error page, where it will say try again later but allow you to go to the other webpages still. Then, when the user tries to add a comment that is just spaces, it will catch it and not submit to the database, as will if the text is too long. When the form is submitted, I add a class to the form and check to see if the form has the class, and if it does, I stop it from submitting, so if the user clicks the submit button multiple times in a row, the comment will only post once. 

## Challenges & Learnings

The first big problem I faced was having the dark mode css to stay when I go to a different page and I was using classList to style the webpage and I could not get styling to stay and ended up doing research and trying out local storage and it worked perfectly. So I still add the class to the element, but when I do that, I either add or remove dark from local storage when I get that when I switch pages so the CSS style stays.

One of the biggest problems I faced was that the page was only showing the first 10 comments until the user clicked show more. I tried changing the each in loop to a for loop but could not update the pug variable I created. I then tried slicing the results of todos to only include 1-10 and then changing it to 1- 20, but it wasn't working. I ended up using something similar to what I did in Dark Mode and created the li element and set display to none, and when the user clicks more, I remove the hidden class from them.  

## Citations 

Lorem Ipsum. (2020). Lorem Ipsum. https://loremipsum.io/generator/?n=5&t=p
Javascript - how to set light/dark mode across multiple pages? - stack overflow. (n.d.). https://stackoverflow.com/questions/72822021/how-to-set-light-dark-mode-across-multiple-pages 

