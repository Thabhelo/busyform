'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Question, QuickChip } from '@/lib/types';
import { VoiceRecorder } from './voice-recorder';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { cn } from '@/lib/utils';

interface QuestionDisplayProps {
  question: Question;
  onAnswer: (value: unknown, audioBlob?: Blob) => void;
  onSkip?: () => void;
  isTranscribing?: boolean;
  autoTranscribedText?: string;
}

export function QuestionDisplay({
  question,
  onAnswer,
  onSkip,
  isTranscribing = false,
  autoTranscribedText,
}: QuestionDisplayProps) {
  const [textValue, setTextValue] = useState('');
  const [selectedChip, setSelectedChip] = useState<string | null>(null);

  const handleVoiceComplete = async (audioBlob: Blob, duration: number) => {
    onAnswer({ audioBlob, duration }, audioBlob);
  };

  const handleTextSubmit = () => {
    if (textValue.trim()) {
      onAnswer({ text: textValue });
    }
  };

  const handleChipSelect = (chip: QuickChip) => {
    setSelectedChip(chip.value.toString());
    onAnswer({ value: chip.value });
  };

  const renderInputField = () => {
    switch (question.type) {
      case 'voice':
        return (
          <VoiceRecorder
            onRecordingComplete={handleVoiceComplete}
            isTranscribing={isTranscribing}
            className="w-full"
          />
        );

      case 'text':
      case 'email':
      case 'phone':
      case 'url':
        return (
          <div className="w-full space-y-4">
            {question.allowVoice !== false && (
              <VoiceRecorder
                onRecordingComplete={handleVoiceComplete}
                isTranscribing={isTranscribing}
              />
            )}
            <div className="flex gap-2">
              <Input
                type={question.type === 'email' ? 'email' : question.type === 'phone' ? 'tel' : 'text'}
                value={autoTranscribedText || textValue}
                onChange={(e) => setTextValue(e.target.value)}
                placeholder={question.placeholder || 'Type your answer...'}
                className="flex-1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleTextSubmit();
                }}
              />
              <Button onClick={handleTextSubmit} disabled={!textValue.trim()}>
                Submit
              </Button>
            </div>
          </div>
        );

      case 'number':
        return (
          <div className="w-full space-y-4">
            {question.allowVoice !== false && (
              <VoiceRecorder
                onRecordingComplete={handleVoiceComplete}
                isTranscribing={isTranscribing}
              />
            )}
            <div className="flex gap-2">
              <Input
                type="number"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                placeholder={question.placeholder || 'Enter a number...'}
                className="flex-1"
              />
              <Button onClick={handleTextSubmit} disabled={!textValue.trim()}>
                Submit
              </Button>
            </div>
          </div>
        );

      case 'yes_no':
        return (
          <div className="w-full space-y-4">
            {question.allowVoice !== false && (
              <VoiceRecorder
                onRecordingComplete={handleVoiceComplete}
                isTranscribing={isTranscribing}
              />
            )}
            <div className="flex gap-4 justify-center">
              <Button
                size="lg"
                variant={selectedChip === 'yes' ? 'default' : 'outline'}
                onClick={() => handleChipSelect({ label: 'Yes', value: 'yes' })}
                className="min-w-32"
              >
                Yes
              </Button>
              <Button
                size="lg"
                variant={selectedChip === 'no' ? 'default' : 'outline'}
                onClick={() => handleChipSelect({ label: 'No', value: 'no' })}
                className="min-w-32"
              >
                No
              </Button>
            </div>
          </div>
        );

      case 'choice':
        return (
          <div className="w-full space-y-4">
            {question.allowVoice !== false && (
              <VoiceRecorder
                onRecordingComplete={handleVoiceComplete}
                isTranscribing={isTranscribing}
              />
            )}
            {question.options && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {question.options.map((option) => (
                  <Button
                    key={option.id}
                    variant={selectedChip === option.value ? 'default' : 'outline'}
                    onClick={() => handleChipSelect({ label: option.label, value: option.value })}
                    className="h-auto py-4 justify-start text-left"
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        );

      case 'scale':
        return (
          <div className="w-full space-y-4">
            {question.allowVoice !== false && (
              <VoiceRecorder
                onRecordingComplete={handleVoiceComplete}
                isTranscribing={isTranscribing}
              />
            )}
            <div className="flex gap-2 justify-center flex-wrap">
              {[1, 2, 3, 4, 5].map((num) => (
                <Button
                  key={num}
                  size="lg"
                  variant={selectedChip === num.toString() ? 'default' : 'outline'}
                  onClick={() => handleChipSelect({ label: num.toString(), value: num })}
                  className="w-14 h-14 rounded-full"
                >
                  {num}
                </Button>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full">
            <VoiceRecorder
              onRecordingComplete={handleVoiceComplete}
              isTranscribing={isTranscribing}
            />
          </div>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.18 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="p-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">
              {question.prompt}
              {question.requiredness === 'required' && (
                <span className="text-destructive ml-1">*</span>
              )}
            </h2>
            {question.description && (
              <p className="text-muted-foreground">{question.description}</p>
            )}
          </div>

          {question.mediaUrl && (
            <div className="rounded-lg overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={question.mediaUrl}
                alt="Question media"
                className="w-full h-auto"
              />
            </div>
          )}

          {question.quickChips && question.quickChips.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {question.quickChips.map((chip, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleChipSelect(chip)}
                >
                  {chip.label}
                </Button>
              ))}
            </div>
          )}

          <div className="pt-4">{renderInputField()}</div>

          {autoTranscribedText && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg"
            >
              <div className="font-medium mb-1">Transcribed:</div>
              {autoTranscribedText}
            </motion.div>
          )}

          {onSkip && question.requiredness !== 'required' && (
            <div className="flex justify-center pt-2">
              <Button variant="ghost" onClick={onSkip}>
                Skip this question
              </Button>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
