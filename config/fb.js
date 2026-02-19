
const admin =require('firebase-admin')
const serviceAccount =require("../serviceAccountKey.json")

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const DB = admin.firestore();

module.exports=DB;
