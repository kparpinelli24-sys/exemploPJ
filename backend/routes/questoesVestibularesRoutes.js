import express from 'express';
import * as controller from '../controllers/questoesVestibularesController.js';

const router = express.Router();

router.get('/', controller.listar);

router.get('/vestibular/:vestibular', controller.buscarPorVestibular);

router.get('/categoria/:categoria', controller.buscarPorCategoria);

router.get('/questao/:palavra', controller.buscarPorPergunta);

router.get('/tema/:tema', controller.buscarTemas);

router.get('/flashcards/:tema', controller.buscarFlashcards);

router.get('/material-auxiliar/:categoria', controller.buscarMaterialAuxiliar);

export default router;