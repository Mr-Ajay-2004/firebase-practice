const DB = require("../config/fb");
const {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
} = require("firebase/firestore");

// CREATE TASK
const addtasks = async (req, res) => {
  try {
    const { tittle } = req.body;
    if (!tittle) {
      return res.status(400).json({ message: "Tittle required" });
    }

    const newtask = {
      tittle,
      completed: true,
      createdAt: new Date(),
    };

    const add = await DB.collection('user').add(newtask);
    console.log('CREATED'+add);
    
     res.status(201).json({ id: add.id, ...newtask });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// GET ALL TASKS
const gettasks = async (req, res) => {
  try {
    const snapshot = await DB.collection('user').get();
    const page=parseInt(req.params.id)||1;
    const limit=parseInt(req.params.id)||5;

    const tasks = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return res.status(201).json(tasks);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};
// pagination 
const panigation=async(req,res)=>{
  const page = parseInt(req.query.page) || 1;  
  const limit = parseInt(req.query.limit) || 5; 

  const snapshot = await DB.collection("user").get();

  const usersArray = [];

  snapshot.forEach(doc => {
    usersArray.push({
      id: doc.key,
      ...doc.data()
    });
  });

  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedUsers = usersArray.slice(startIndex, endIndex);

  res.json({
    page,
    limit,
    totalUsers: usersArray.length,
    data: paginatedUsers
  });
}
// GET TASK BY ID
const getid = async (req, res) => {
  try {
    const docRef = DB.collection('user').doc(req.params.id);
    const getdata = await docRef.get();

    if (!getdata.exists) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(201).json({ id: getdata.id, ...getdata.data() });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// UPDATE TASK BY ID
const updatebyid = async (req, res) => {
  try {
    const docRef = DB.collection('user').doc(req.params.id)
    await docRef.update(req.params.id)
    return res.status(200).json({ message: "Updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

// DELETE TASK BY ID
const deletebyid = async (req, res) => {
  try {
    const docRef = DB.collection('user').doc(req.params.id);
    await docRef.delete()
    return res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addtasks,
  gettasks,
  getid,
  updatebyid,
  deletebyid,panigation,
};
