const express = require("express");
const app = express();
app.use(express.json());

// Routes
const sosRoutes = require("./routes/sosRoutes");
const contactsRoutes = require("./routes/contactsRoutes");

app.use("/api/sos", sosRoutes);
app.use("/api/contacts", contactsRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

