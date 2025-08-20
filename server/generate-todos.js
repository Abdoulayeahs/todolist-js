const fs = require("fs");
const { faker } = require("@faker-js/faker");

// Génère des données factices
function generateData() {
  const data = { users: [], todos: [] };

  // Générer 10 utilisateurs
  for (let i = 1; i <= 10; i++) {
    data.users.push({
      id: i,
      name: faker.person.fullName(),
      email: faker.internet.email(),
      city: faker.location.city(),
    });
  }

  // Générer 20 tâches (todos)
  for (let i = 1; i <= 20; i++) {
    data.todos.push({
      id: Date.now() + i + 1000,
      title: faker.lorem.sentence(5),
      completed: faker.datatype.boolean(),
    //   userId: faker.number.int({ min: 1, max: 10 }),
    });
  }

  return data;
}

// Écrit les données dans db.json
fs.writeFileSync("db.json", JSON.stringify(generateData(), null, 2));
console.log("✅ db.json généré avec succès !");
