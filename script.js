const cart = ["mouse", "keyboard"];

// 1. Bættu "monitor" aftan á arrayið
// 2. Bættu svo líka "cable" og "adapter" við
// 3. Prentaðu út cart
cart.push("monitor");
cart.push("cable", "adapter");
console.log(cart);

const queue = ["Anna", "Bjarni", "Dóra"];

// 1. Taktu síðasta nafnið úr queue og geymdu í breytu
// 2. Prentaðu út breytuna
// 3. Prentaðu út queue eftir breytinguna
const lastperson = queue.pop();
console.log(lastperson);
console.log(queue);

const line = ["fyrstur", "annar", "þriðji"];

// 1. Taktu fyrsta stakið úr line
// 2. Prentaðu út hvaða stak fór út
// 3. Prentaðu út line eftir breytinguna
const firstperson = line.shift();
console.log(firstperson);
console.log(line);

const scores = [20, 30, 40];

// 1. Bættu 10 fremst í arrayið
// 2. Bættu svo 0 líka fremst
// 3. Prentaðu út scores
scores.unshift(10);
scores.unshift(0);
console.log(scores);

const colors = ["red", "green", "blue"];

// 1. Athugaðu hvort "green" sé í arrayinu
// 2. Athugaðu hvort "yellow" sé í arrayinu
// 3. Prentaðu út bæði svörin
const hasgreen = colors.includes("green");
const hasyellow = colors.includes("yellow");
console.log(hasgreen);
console.log(hasyellow);

const users = ["Danni", "Jón", "Kinga", "Agnar"];

// 1. Finndu user sem heitir "Kinga"
// 2. Prentaðu út userinn
const user = users.find((u) => u === "Kinga");
console.log(user);

const todo = [
  { id: 11, text: "læra", done: false },
  { id: 12, text: "æfa", done: true },
  { id: 13, text: "sofa", done: false },
];

// 1. Finndu index á task með id 12
// 2. finndu index á fyrsta task sem er done === false

const indexbyiid = todo.findIndex((t) => t.id === 12);
console.log(indexbyiid);

const indexbydone = todo.findIndex((t) => t.done === false);
console.log(indexbydone);
