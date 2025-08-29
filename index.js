const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;
    
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input. 'data' must be an array."
      });
    }

    const numbers = [];
    const alphabets = [];
    const specialChars = [];
    
    data.forEach(item => {
      const str = String(item);
      
      if (!isNaN(str) && str.trim() !== '') {
        numbers.push(Number(str));
      } 
      else if (str.length === 1 && /[a-zA-Z]/.test(str)) {
        alphabets.push(str.toUpperCase());
      }
      else {
        specialChars.push(str);
      }
    });

    const evenNumbers = numbers.filter(num => num % 2 === 0).map(num => num.toString());
    const oddNumbers = numbers.filter(num => num % 2 !== 0).map(num => num.toString());
    
    const sum = numbers.reduce((acc, num) => acc + num, 0).toString();
    
    let concatString = '';
    const reversedAlphabets = [...alphabets].reverse();
    reversedAlphabets.forEach((char, index) => {
      concatString += index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
    });

    const response = {
      is_success: true,
      user_id: "shantanu_jana_13052003",
      email: "janashantanu513@gamil.com",
      roll_number: "22bce8618",
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialChars,
      sum: sum,
      concat_string: concatString
    };

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      is_success: false,
      error: "Internal server error"
    });
  }
});

app.get('/bfhl', (req, res) => {
  res.status(200).json({ operation_code: 1 });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});