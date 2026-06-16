require("dotenv").config();
const app = require("./src/app");

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`E-commerce store API running on port ${PORT}`);
});
