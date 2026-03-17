import express from 'express';
import filmesRouter from './routes/filmes';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/filmes', filmesRouter);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
