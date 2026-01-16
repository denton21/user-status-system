'use client';

import { useState, useEffect } from 'react';
import { Input, Button } from '@/components/ui';
import { MessageSquare, X } from 'lucide-react';

interface CustomStatusInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  disabled?: boolean;
}

export function CustomStatusInput({
  value,
  onChange,
  placeholder = 'What are you working on? (e.g., "Lunch until 2 PM")',
  maxLength = 100,
  disabled = false,
}: CustomStatusInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        <MessageSquare className="inline h-4 w-4 mr-1" />
        Custom Message (optional)
      </label>
      
      <div className="relative">
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="pr-20"
        />
        
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            disabled={disabled}
            className="absolute right-12 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
          {value.length}/{maxLength}
        </span>
      </div>

      {isFocused && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Let your team know what you're up to
        </p>
      )}
    </div>
  );
}
