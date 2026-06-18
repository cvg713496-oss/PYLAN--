const express = require('express');

// បានបន្ថែម updatePerson និង deletePerson នៅទីនេះ
const { 
    createUser, 
    getUsers, 
    getProvinces, 
    getProvinceById, 
    getPeople, 
    getPersonById, 
    createPerson, 
    searchPeople,
    updatePerson, // បន្ថែមថ្មី
    deletePerson  // បន្ថែមថ្មី
} = require('../controllers/userController'); 

const router = express.Router();

router.post('/users', createUser);
router.get('/users', getUsers);

router.get('/provinces', getProvinces);
router.get('/provinces/:id', getProvinceById);

router.post('/people', createPerson);
router.get('/people/search', searchPeople); 
router.get('/people', getPeople);
router.get('/people/:id', getPersonById);

// បន្ថែម Route នេះដើម្បីឱ្យវាស្គាល់ពាក្យ /api/people/:id
router.put('/people/:id', updatePerson);     // សម្រាប់ Edit
router.delete('/people/:id', deletePerson);  // សម្រាប់ Delete

module.exports = router;