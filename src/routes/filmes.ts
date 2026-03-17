import { Router, Request, Response } from 'express';
import { Filme } from '../models/filme';

const router = Router();

const filmes: Filme[] = [];
let proximoId = 1;

// GET /filmes - Lista todos os filmes
router.get('/', (req: Request, res: Response) => {
  res.json(filmes);
});

// GET /filmes/:id - Busca um filme pelo id
router.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const filme = filmes.find((f) => f.id === id);

  if (!filme) {
    res.status(404).json({ mensagem: 'Filme não encontrado.' });
    return;
  }

  res.json(filme);
});

// POST /filmes - Cria um novo filme
router.post('/', (req: Request, res: Response) => {
  const { titulo, diretor, ano, assistido } = req.body;

  if (!titulo || !diretor || !ano) {
    res.status(400).json({ mensagem: 'Os campos titulo, diretor e ano são obrigatórios.' });
    return;
  }

  const novoFilme: Filme = {
    id: proximoId++,
    titulo,
    diretor,
    ano,
    assistido: assistido ?? false,
  };

  filmes.push(novoFilme);
  res.status(201).json(novoFilme);
});

// PUT /filmes/:id - Substitui completamente um filme
router.put('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = filmes.findIndex((f) => f.id === id);

  if (index === -1) {
    res.status(404).json({ mensagem: 'Filme não encontrado.' });
    return;
  }

  const { titulo, diretor, ano, assistido } = req.body;

  if (!titulo || !diretor || !ano) {
    res.status(400).json({ mensagem: 'Os campos titulo, diretor e ano são obrigatórios.' });
    return;
  }

  filmes[index] = { id, titulo, diretor, ano, assistido: assistido ?? false };
  res.json(filmes[index]);
});

// PATCH /filmes/:id - Atualiza parcialmente um filme
router.patch('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = filmes.findIndex((f) => f.id === id);

  if (index === -1) {
    res.status(404).json({ mensagem: 'Filme não encontrado.' });
    return;
  }

  filmes[index] = { ...filmes[index], ...req.body, id };
  res.json(filmes[index]);
});

// DELETE /filmes/:id - Remove um filme
router.delete('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = filmes.findIndex((f) => f.id === id);

  if (index === -1) {
    res.status(404).json({ mensagem: 'Filme não encontrado.' });
    return;
  }

  filmes.splice(index, 1);
  res.status(204).send();
});

export default router;
