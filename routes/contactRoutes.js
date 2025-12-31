const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

/* CREATE */
router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json(contact);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* READ */
router.get("/", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

/* UPDATE */
router.put("/:id", async (req, res) => {
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Contact Deleted" });
});

module.exports = router;
