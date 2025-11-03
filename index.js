// index.js
// where your node app starts

// init project
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Enable CORS so the API is remotely testable by FCC
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// Serve static files
app.use(express.static('public'));

// Serve index.html on root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Utility function to check invalid dates
const isInvalidDate = (date) => date.toUTCString() === 'Invalid Date';

// API endpoint with optional date parameter
app.get('/api/:date?', (req, res) => {
  let { date } = req.params;

  // No date parameter: use current time
  if (!date) {
    const now = new Date();
    return res.json({
      unix: now.getTime(),
      utc: now.toUTCString()
    });
  }

  // Try parsing the date
  let parsedDate = new Date(date);

  // If invalid, try parsing as number (timestamp)
  if (isInvalidDate(parsedDate)) {
    parsedDate = new Date(parseInt(date));
  }

  // If still invalid, return error
  if (isInvalidDate(parsedDate)) {
    return res.json({ error: 'Invalid Date' });
  }

  // Return valid result
  res.json({
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString()
  });
});

// Listen on the port
const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('✅ Your app is listening on port ' + listener.address().port);
});
