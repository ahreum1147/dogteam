require('dotenv').config();
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const articleRoutes = require('./routes/articles');
app.use('/articles', articleRoutes);

app.get('/', (req, res) => {
  res.send('서버 정상 작동 중!');
});

app.listen(port, () => {
  console.log(`✅ 서버가 http://localhost:${port} 에서 실행 중입니다.`);
});
