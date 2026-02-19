const express = require('express');
const router = express.Router();

const {
  addtasks,
  gettasks,
  getid,
  updatebyid,
  deletebyid
} = require('../controllers/crudcontrollers');

// CREATE
router.post('/add', addtasks);

// GET ALL
router.get('/all', gettasks);

// GET BY ID
router.get('/:id', getid);

// UPDATE
router.put('/:id', updatebyid);

// DELETE
router.delete('/:id', deletebyid);

module.exports = router;
