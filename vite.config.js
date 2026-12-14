import fs from "node:fs";
export default {
  base: "/MYPortfolio/",
  publicDir: fs.readFileSync("node_modules/.portfolio/stage.txt", "utf8"),
};
