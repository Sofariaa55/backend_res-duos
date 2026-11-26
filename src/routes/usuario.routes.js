const express = require('express');
const router = express.Router();

const { cadastrar, listar } = require('../controllers/usuario.controller');

router.post('/cadastrar', cadastrar);
router.get("/listar", listar);
router.put("/alterar/:id", alterar);

module.exports = router;