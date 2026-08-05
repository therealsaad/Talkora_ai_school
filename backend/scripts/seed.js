require("../src/config/env");

const mongoose = require("mongoose");
const Lesson = require("../src/models/Lesson");
const Exercise = require("../src/models/Exercise");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await Exercise.deleteMany({});
  await Lesson.deleteMany({});

  const lesson = await Lesson.create({
    title: "Introducing Yourself",
    description: "Learn simple English sentences for introducing yourself.",
    grade: 4,
    subject: "English",
    level: "beginner",
    isPublished: true
  });

  await Exercise.create([
    {
      lesson: lesson._id,
      type: "mcq",
      question: "Which sentence introduces your name?",
      options: ["I am ten.", "My name is Sam.", "I like football.", "I live in Pune."],
      answer: "My name is Sam.",
      points: 10
    },
    {
      lesson: lesson._id,
      type: "speaking",
      question: "Say: Hello, my name is Sam.",
      points: 20
    }
  ]);

  console.log("Talkora seed complete.");
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});