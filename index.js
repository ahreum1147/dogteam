const express = require('express');
const app = express();
const port = 3000;
const commentRoutes = require('./routes/commentRoutes');

app.use(express.json());
app.use('/api/comments', commentRoutes);

app.get('/', (req, res) => {
  res.send('서버 정상 작동 중!');
});

app.listen(port, () => {
  console.log(`✅ 서버가 http://localhost:${port} 에서 실행 중입니다.`);
});
