// The "Where to start" guide at the top of each topic hub. Written by hand: say what the topic's
// articles show and which to read first. Every claim must match the linked articles. Update a guide
// when a stronger starting article goes live. Links must point to posts that are already live.
import type { CategorySlug } from '../config';

export interface TopicGuide {
  paragraphs: string[];
  start: { slug: string; title: string; why: string }[];
}

const GUIDES: Record<CategorySlug, TopicGuide> = {
  relationships: {
    paragraphs: [
      'Relationship advice is full of confident labels, and the evidence behind them is uneven. Partners do tend to be alike. The five love languages are popular, but studies give them little support.',
      'Several articles here deal with harmful patterns such as gaslighting and love bombing. Each one explains how the pattern differs from an ordinary disagreement or early excitement, and where to get help.',
    ],
    start: [
      { slug: 'attachment-styles', title: 'Attachment styles', why: 'how comfortable you are with closeness, and whether that can change.' },
      { slug: 'gottman-four-horsemen', title: 'The four horsemen', why: 'four ways of arguing that do damage, with an alternative to each.' },
      { slug: 'what-is-gaslighting', title: 'Gaslighting', why: 'what the word means, and what it is often wrongly used for.' },
    ],
  },
  habits: {
    paragraphs: [
      'Habits run on cues. When you repeat an action in the same situation, the situation starts to trigger it. That is why changing your surroundings often does more than trying harder.',
      'The articles also check popular claims against the studies. The 21-day rule never came from habit research, and the idea that willpower runs out like fuel did poorly when many labs tested it.',
    ],
    start: [
      { slug: 'how-long-does-it-take-to-form-a-habit', title: 'How long a habit takes to form', why: 'where 66 days comes from, and why your own number may differ a lot.' },
      { slug: 'how-to-break-a-bad-habit', title: 'How to break a bad habit', why: 'five strategies that do not depend on willpower.' },
      { slug: 'habit-stacking', title: 'Habit stacking', why: 'how to attach a new habit to one you already have.' },
    ],
  },
  personality: {
    paragraphs: [
      'Researchers usually describe personality as a set of scales, with most people somewhere in the middle. Many popular tests sort people into types, which is a large part of why the two disagree.',
      'Start with the Big Five, because the other articles here refer back to it. You can also take our free Big Five test, which uses public-domain questions.',
    ],
    start: [
      { slug: 'big-five-personality-traits', title: 'The Big Five traits', why: 'the model most personality psychologists use.' },
      { slug: 'is-myers-briggs-accurate', title: 'Is Myers-Briggs accurate?', why: 'what its scales measure, and where the 16 types go wrong.' },
      { slug: 'what-is-a-narcissist', title: 'What is a narcissist?', why: 'the difference between a trait and a diagnosis.' },
    ],
  },
  emotions: {
    paragraphs: [
      'These articles look at everyday feelings: what sets them off, what they do, and which common advice about them holds up. Grief does not move through five fixed stages, and forced cheerfulness can make a hard time worse.',
      'They are general explanations and cannot tell you what is behind your own feelings. If a feeling lasts for weeks or gets in the way of daily life, please talk to a doctor or therapist.',
    ],
    start: [
      { slug: 'stress-vs-anxiety', title: 'Stress vs anxiety', why: 'how to tell them apart, and when to get help.' },
      { slug: 'how-to-stop-overthinking', title: 'How to stop overthinking', why: 'why going over a problem again rarely solves it.' },
      { slug: 'stages-of-grief', title: 'The five stages of grief', why: 'where they came from, and models that fit grief better.' },
    ],
  },
  'brain-and-behavior': {
    paragraphs: [
      'This topic covers memory, thinking errors and the famous experiments. Many of those experiments are remembered differently from how they happened, so each article goes back to what was done and what later researchers found.',
      'Two articles let you take part. You can try the 2-4-6 number puzzle in the confirmation bias article, and plan a review date in the one on the forgetting curve.',
    ],
    start: [
      { slug: 'confirmation-bias', title: 'Confirmation bias', why: 'why we look for a yes, with the puzzle that shows it.' },
      { slug: 'forgetting-curve', title: 'The forgetting curve', why: 'when to review so that you remember more.' },
      { slug: 'stanford-prison-experiment', title: 'The Stanford prison experiment', why: 'what the archives later revealed about it.' },
    ],
  },
  'work-and-money': {
    paragraphs: [
      'Decisions about work and money are shaped by things we rarely notice, such as the first number we hear or what we have already spent. The articles here explain the studies and then turn them into questions you can ask before you decide.',
      'Some well-known claims come with a warning. The study of hungry judges has been seriously challenged, and having more choice is not always worse.',
    ],
    start: [
      { slug: 'why-do-i-procrastinate', title: 'Why do I procrastinate?', why: 'how putting things off works as mood repair.' },
      { slug: 'sunk-cost-fallacy', title: 'The sunk cost fallacy', why: 'a simple test for when to stop.' },
      { slug: 'burnout', title: 'Burnout', why: 'its three signs and the six work problems behind it.' },
    ],
  },
};

export function getTopicGuide(category: string): TopicGuide | undefined {
  return GUIDES[category as CategorySlug];
}
