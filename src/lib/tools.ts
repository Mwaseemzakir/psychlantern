// Data for the free self-tests under /tools/. Scoring runs in the visitor's browser and nothing is
// stored or sent anywhere, so the tests need no consent and collect no personal data.

export interface ToolLink {
  href: string;
  title: string;
  summary: string;
}

/** The tests listed on /tools/. Interactive demos inside articles are added by the page itself. */
export const TESTS: ToolLink[] = [
  {
    href: '/tools/big-five-personality-test/',
    title: 'Big Five Personality Test',
    summary:
      'A free 50-question test of openness, conscientiousness, extraversion, agreeableness and neuroticism, built on public-domain items from the International Personality Item Pool.',
  },
  {
    href: '/tools/attachment-style-quiz/',
    title: 'Attachment Style Quiz',
    summary:
      'Twelve questions that place you on the two dimensions researchers use, attachment anxiety and attachment avoidance, with a plain explanation of what your result does and does not mean.',
  },
];

/** Interactive demos inside articles, keyed by post folder name. /tools/ lists those whose post is live. */
export const DEMOS: Record<string, { title: string; summary: string }> = {
  'stroop-effect': {
    title: 'Stroop test',
    summary: 'Name the ink color of each word as fast as you can and see how much slower you are when the word and the color clash.',
  },
  'confirmation-bias': {
    title: 'The 2-4-6 puzzle',
    summary: 'Work out a hidden number rule by testing your own examples, as people did in a 1960 study of how we check our guesses.',
  },
  'forgetting-curve': {
    title: 'Review date planner',
    summary: 'Enter the day you learn something and the day of your test to see when one review is likely to help most.',
  },
  'gamblers-fallacy': {
    title: 'Coin flip streak simulator',
    summary: 'Flip up to 100,000 virtual coins and check what really comes after five heads in a row.',
  },
};

// ---------------------------------------------------------------------------------------------
// Big Five: the 50-item IPIP representation of Goldberg's (1992) markers for the Big-Five factor
// structure. The IPIP items are in the public domain (https://ipip.ori.org/): they may be copied,
// edited and used for any purpose without permission or a fee. The wording below adds "I" to each
// item, a common edit that keeps the meaning. Items are shown in the IPIP order (E, A, C, N, O
// repeating). `key` is +1 when agreeing raises the trait score and -1 when it lowers it.
// IPIP scores factor IV as emotional stability; here every key is flipped so it scores neuroticism,
// the name used in our Big Five article.
// ---------------------------------------------------------------------------------------------

export type TraitId = 'O' | 'C' | 'E' | 'A' | 'N';

export interface Trait {
  id: TraitId;
  name: string;
  /** What a score toward each end of the scale tends to describe. */
  low: string;
  middle: string;
  high: string;
}

export const TRAITS: Trait[] = [
  {
    id: 'O',
    name: 'Openness to experience',
    low: 'You lean toward the familiar and the practical. You may prefer concrete facts and proven ways of doing things to abstract ideas and novelty.',
    middle: 'Your answers sit near the middle. You may enjoy some new ideas and experiences while still valuing the familiar and the practical.',
    high: 'You lean toward ideas, imagination and new experiences. You may enjoy abstract thinking, art or unusual ways of looking at things.',
  },
  {
    id: 'C',
    name: 'Conscientiousness',
    low: 'You lean toward a flexible, spontaneous style. Plans, schedules and tidiness may matter less to you than keeping your options open.',
    middle: 'Your answers sit near the middle. You may plan and organize when it matters, while staying relaxed about structure at other times.',
    high: 'You lean toward order, planning and follow-through. You may like schedules, notice details and get tasks done early.',
  },
  {
    id: 'E',
    name: 'Extraversion',
    low: 'You lean toward the reserved, quieter end. You may prefer small groups or time alone and feel less need to be the center of attention.',
    middle: 'Your answers sit near the middle, which some people call ambivert. You may enjoy company and still need time on your own to recharge.',
    high: 'You lean toward the outgoing, sociable end. You may enjoy meeting people, starting conversations and being around a lot of activity.',
  },
  {
    id: 'A',
    name: 'Agreeableness',
    low: 'You lean toward a more skeptical, direct and competitive style. You may put honesty or your own goals ahead of smoothing things over.',
    middle: 'Your answers sit near the middle. You may be warm and cooperative with most people while still standing your ground when it counts.',
    high: 'You lean toward warmth, trust and cooperation. You may notice how others feel and go out of your way to help.',
  },
  {
    id: 'N',
    name: 'Neuroticism',
    low: 'You lean toward the calm, emotionally steady end. Stress and setbacks may tend to pass without unsettling you for long.',
    middle: 'Your answers sit near the middle. You may feel stress and worry at times, without it usually taking over for long.',
    high: 'You lean toward feeling stress, worry and mood changes more strongly. This is common and is not a diagnosis of anything.',
  },
];

export interface Item {
  text: string;
  trait: TraitId;
  key: 1 | -1;
}

const E: [string, 1 | -1][] = [
  ['I am the life of the party.', 1],
  ["I don't talk a lot.", -1],
  ['I feel comfortable around people.', 1],
  ['I keep in the background.', -1],
  ['I start conversations.', 1],
  ['I have little to say.', -1],
  ['I talk to a lot of different people at parties.', 1],
  ["I don't like to draw attention to myself.", -1],
  ["I don't mind being the center of attention.", 1],
  ['I am quiet around strangers.', -1],
];
const A: [string, 1 | -1][] = [
  ['I feel little concern for others.', -1],
  ['I am interested in people.', 1],
  ['I insult people.', -1],
  ["I sympathize with others' feelings.", 1],
  ["I am not interested in other people's problems.", -1],
  ['I have a soft heart.', 1],
  ['I am not really interested in others.', -1],
  ['I take time out for others.', 1],
  ["I feel others' emotions.", 1],
  ['I make people feel at ease.', 1],
];
const C: [string, 1 | -1][] = [
  ['I am always prepared.', 1],
  ['I leave my belongings around.', -1],
  ['I pay attention to details.', 1],
  ['I make a mess of things.', -1],
  ['I get chores done right away.', 1],
  ['I often forget to put things back in their proper place.', -1],
  ['I like order.', 1],
  ['I shirk my duties.', -1],
  ['I follow a schedule.', 1],
  ['I am exacting in my work.', 1],
];
// Keys already flipped from emotional stability to neuroticism.
const N: [string, 1 | -1][] = [
  ['I get stressed out easily.', 1],
  ['I am relaxed most of the time.', -1],
  ['I worry about things.', 1],
  ['I seldom feel blue.', -1],
  ['I am easily disturbed.', 1],
  ['I get upset easily.', 1],
  ['I change my mood a lot.', 1],
  ['I have frequent mood swings.', 1],
  ['I get irritated easily.', 1],
  ['I often feel blue.', 1],
];
const O: [string, 1 | -1][] = [
  ['I have a rich vocabulary.', 1],
  ['I have difficulty understanding abstract ideas.', -1],
  ['I have a vivid imagination.', 1],
  ['I am not interested in abstract ideas.', -1],
  ['I have excellent ideas.', 1],
  ['I do not have a good imagination.', -1],
  ['I am quick to understand things.', 1],
  ['I use difficult words.', 1],
  ['I spend time reflecting on things.', 1],
  ['I am full of ideas.', 1],
];

/** All 50 items in the IPIP presentation order: E, A, C, N, O, E, A, ... */
export const BIG_FIVE_ITEMS: Item[] = Array.from({ length: 10 }, (_, i) =>
  (
    [
      ['E', E],
      ['A', A],
      ['C', C],
      ['N', N],
      ['O', O],
    ] as const
  ).map(([trait, list]) => ({ text: list[i][0], key: list[i][1], trait })),
).flat();

export const BIG_FIVE_SCALE = ['Very inaccurate', 'Moderately inaccurate', 'Neither accurate nor inaccurate', 'Moderately accurate', 'Very accurate'];

// ---------------------------------------------------------------------------------------------
// Attachment quiz: original statements written for PsychLantern around the two dimensions in the
// attachment research (anxiety and avoidance). They are not a validated questionnaire, and the
// page says so. The validated scales (such as the ECR-R) are free for research, but their terms
// do not cover use on a commercial website, so they are not reproduced here.
// ---------------------------------------------------------------------------------------------

export type AttachmentDimension = 'anxiety' | 'avoidance';

export interface AttachmentItem {
  text: string;
  dimension: AttachmentDimension;
  key: 1 | -1;
}

export const ATTACHMENT_ITEMS: AttachmentItem[] = [
  { text: "When someone close to me takes a long time to reply, I start wondering whether something is wrong between us.", dimension: 'anxiety', key: 1 },
  { text: 'I would rather sort out my problems on my own than lean on someone.', dimension: 'avoidance', key: 1 },
  { text: 'I often need to hear that the people I love still care about me.', dimension: 'anxiety', key: 1 },
  { text: 'When I am going through something hard, I am happy to turn to the people close to me.', dimension: 'avoidance', key: -1 },
  { text: 'I worry that the people I care about will lose interest in me.', dimension: 'anxiety', key: 1 },
  { text: 'I feel uneasy when someone wants to get very close to me.', dimension: 'avoidance', key: 1 },
  { text: 'I rarely worry that people I am close to will leave me.', dimension: 'anxiety', key: -1 },
  { text: 'I find it hard to talk about my feelings, even with people I trust.', dimension: 'avoidance', key: 1 },
  { text: 'When a partner or close friend seems distant, it hurts me more than it seems to hurt others.', dimension: 'anxiety', key: 1 },
  { text: 'When a relationship starts to get serious, part of me wants to pull back.', dimension: 'avoidance', key: 1 },
  { text: 'I spend a lot of time thinking about whether my relationships will last.', dimension: 'anxiety', key: 1 },
  { text: 'I feel comfortable when the people close to me rely on me.', dimension: 'avoidance', key: -1 },
];

export const AGREE_SCALE = ['Strongly disagree', 'Disagree', 'Neither agree nor disagree', 'Agree', 'Strongly agree'];

/** Turns a sum of 1-to-5 answers into 0 to 100: 0 means every answer at the low end, 100 every answer at the high end. */
export function toPercent(sum: number, items: number): number {
  return Math.round(((sum - items) / (items * 4)) * 100);
}
