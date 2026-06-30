const express = require('express');
const router = express.Router();

let posts = [];

router.get('/', (req, res) => {
  res.render('index', { posts });
});

router.get('/new', (req, res) => {
  res.render('new');
});

router.post('/create', (req, res) => {
  const { title, content } = req.body;
  posts.push({ id: Date.now(), title, content });
  res.redirect('/');
});

router.get('/edit/:id', (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  res.render('edit', { post });
});

router.post('/update/:id', (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  post.title = req.body.title;
  post.content = req.body.content;
  res.redirect('/');
});

router.post('/delete/:id', (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.redirect('/');
});

module.exports = router;