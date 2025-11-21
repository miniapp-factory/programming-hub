"use client";

import { useState, useMemo } from "react";
import { Result } from "./result";

type Animal = "cat" | "dog" | "fox" | "hamster" | "horse";

interface Option {
  text: string;
  animal: Animal;
}

interface Question {
  question: string;
  options: Option[];
}

const questions: Question[] = [
  {
    question: "What’s your favorite type of food?",
    options: [
      { text: "Fish", animal: "cat" },
      { text: "Bones", animal: "dog" },
      { text: "Berries", animal: "fox" },
      { text: "Seeds", animal: "hamster" },
      { text: "Grass", animal: "horse" },
    ],
  },
  {
    question: "Which activity do you enjoy most?",
    options: [
      { text: "Sleeping", animal: "cat" },
      { text: "Playing fetch", animal: "dog" },
      { text: "Hunting", animal: "fox" },
      { text: "Running in a wheel", animal: "hamster" },
      { text: "Racing", animal: "horse" },
    ],
  },
  {
    question: "What’s your preferred living environment?",
    options: [
      { text: "Indoor", animal: "cat" },
      { text: "Outdoor", animal: "dog" },
      { text: "Forest", animal: "fox" },
      { text: "Cage", animal: "hamster" },
      { text: "Pasture", animal: "horse" },
    ],
  },
  {
    question: "How do you handle stress?",
    options: [
      { text: "Curl up", animal: "cat" },
      { text: "Run around", animal: "dog" },
      { text: "Hide", animal: "fox" },
      { text: "Chew", animal: "hamster" },
      { text: "Gallop", animal: "horse" },
    ],
  },
  {
    question: "What’s your favorite color?",
    options: [
      { text: "Black", animal: "cat" },
      { text: "Brown", animal: "dog" },
      { text: "Orange", animal: "fox" },
      { text: "White", animal: "hamster" },
      { text: "Grey", animal: "horse" },
    ],
  },
];

export function Quiz() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<Animal, number>>({
    cat: 0,
    dog: 0,
    fox: 0,
    hamster: 0,
    horse: 0,
  });

  const shuffledOptions = useMemo(() => {
    return questions[current].options
      .slice()
      .sort(() => Math.random() - 0.5);
  }, [current]);

  const handleAnswer = (animal: Animal) => {
    setScores((prev) => ({ ...prev, [animal]: prev[animal] + 1 }));
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setCurrent(-1); // show result
    }
  };

  if (current === -1) {
    const maxAnimal = Object.entries(scores).reduce((a, b) =>
      b[1] > a[1] ? b : a
    )[0] as Animal;
    return <Result animal={maxAnimal} onRetake={() => {
      setScores({ cat: 0, dog: 0, fox: 0, hamster: 0, horse: 0 });
      setCurrent(0);
    }} />;
  }

  return (
    <div className="w-full max-w-md text-center">
      <h2 className="text-xl font-semibold mb-4">
        {questions[current].question}
      </h2>
      <div className="flex flex-col gap-2">
        {shuffledOptions.map((opt) => (
          <button
            key={opt.text}
            className="btn btn-primary"
            onClick={() => handleAnswer(opt.animal)}
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
}
