var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next){
  res.render('home', { title: 'Home Page'});
});
router.get('/menu', function (req, res, next) {
    res.render('menu', { title: 'Menu'});
});
router.get('/about', function (req, res, next) {
    res.render('about_us', { title: 'About Us'});
});
router.get('/error', function (req, res, next){
    res.render('error', { title: 'Error'});
});
router.post('/create', function (req, res, next) {
    const { task } = req.body;
    try {
      req.db.query('INSERT INTO todos (task) VALUES (?);', [task], (err, results) => {
        if (err) {
          console.error('Error adding todo:', err);
          return res.redirect('/error');
        }
        console.log('Todo added successfully:', results);
        // Redirect to the home page after adding
        res.redirect('/comments');
        
      });
    } catch (error) {

      console.error('Error adding todo:', error);
      res.status(500).send('Error adding todo');
    }
});

router.get('/comments', function (req, res, next) {
    try {
      req.db.query('SELECT * FROM todos;', (err, results) => {
      if (err) {
        console.error('Error fetching todos:', err);
        return res.redirect('/error');
      }
      res.render('comments', { title: 'Customer Comments', todos: results });
    });
    } catch (error) {
      console.error('Error fetching items:', error);
      res.status(500).send('Error fetching items');
    }
});





module.exports = router;