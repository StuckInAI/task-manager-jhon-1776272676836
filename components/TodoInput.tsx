'use client';

import { useState } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value);
      setValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 p-5 border-b border-gray-100">
      <button
        type="submit"
        className="flex-shrink-0 w-8 h-8 rounded-full border-2 border-violet-300 flex items-center justify-center hover:border-violet-500 hover:bg-violet-50 transition-all duration-200"
        aria-label="Add todo"
      >
        <svg
          className="w-4 h-4 text-violet-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
      <input
        type="text"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 text-gray-700 placeholder-gray-300 text-base outline-none bg-transparent"
      />
    </form>
  );
}
