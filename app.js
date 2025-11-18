const express = require('express');
const app = express();
const port = 8080;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});
// app.post('/api/transform', (req, res) => {
//     const {sentence} = req.body;
//     console.log(sentence);
//     let wordCount = sentence.split(' ').length;
//     let seqUniqueWords = []
//     let uniqueWords = sentence.split(' ').map(word => word.toLowerCase());
//     uniqueWords.map(word => {
//         if (!seqUniqueWords.includes(word)) {
//             seqUniqueWords.push(word);
//         }
//     });
//     let reverseSentence = sentence.split(' ').reverse().join(' ');
//     res.send({'word_count': wordCount, 'unique_words': seqUniqueWords, 'reversed_sentence': reverseSentence});
// });
const routes = require('./routes/index');
app.use('/', routes);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});