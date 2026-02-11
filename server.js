const express = require('express');
const path = require('path');
const app = express();
let port = 3000;

// Serve static files from public directory
app.use(express.static('public'));

app.set("views", path.join(__dirname, "/views"));

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'jobpulse.html'));
});

// Routes for other HTML pages
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'ContactUs.html'));
});

app.get('/explorejobs', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'explorejobs.html'));
});

// Category routes
app.get('/software', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'software.html'));
});

app.get('/marketing', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'marketing.html'));
});

app.get('/finance', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'finance.html'));
});

app.get('/healthcare', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'healthcare.html'));
});

app.get('/education', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'education.html'));
});

// Form routes
app.get('/ITform', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'ITform.html'));
});

app.get('/educationform', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'educationform.html'));
});

app.get('/financeform', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'financeform.html'));
});

app.get('/healthcareform', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'healthcareform.html'));
});

app.get('/marketingform', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'marketingform.html'));
});

app.get("/home", (req, res) => {
  res.render("jobpulse.ejs");
})

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});