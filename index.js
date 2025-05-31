const express = require('express');
const app = express();
const port = 3000;
require('dotenv').config();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('서버 정상 작동 중!');
});
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

app.listen(port, () => {
  console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});