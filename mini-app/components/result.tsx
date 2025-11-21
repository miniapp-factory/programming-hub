"use client";

import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

type Animal = "cat" | "dog" | "fox" | "hamster" | "horse";

interface ResultProps {
  animal: Animal;
  onRetake: () => void;
}

export function Result({ animal, onRetake }: ResultProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-2xl font-semibold">
        You are most like a {animal}!
      </h2>
      <img
        src={`/${animal}.png`}
        alt={animal}
        width={512}
        height={512}
        className="rounded-md"
      />
      <Share
        text={`I scored a ${animal}! Check out the Animal Quiz App: ${url}`}
      />
      <button className="btn btn-secondary" onClick={onRetake}>
        Retake Quiz
      </button>
    </div>
  );
}
