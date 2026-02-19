const DB = require('../config/fb');

const transition1 = async (req, res) => {
  try {

    const bookingSeat = 1;
    const userId = req.body.id;

    const refdb = DB.collection('user').doc(userId);

    await DB.runTransaction(async (transaction) => {

      const doc = await transaction.get(refdb);

      if (!doc.exists) {
        throw new Error("Invalid data");
      }

      const availableSeats = doc.data().availableSeats;

      if (availableSeats < bookingSeat) {
        throw new Error("Not enough seats available");
      }

      const remainingSeat = availableSeats - bookingSeat;

      transaction.update(refdb, {
        availableSeats: remainingSeat
      });

    });

    res.status(200).json({
      message: "Your seat was booked"
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
};

module.exports = transition1;
