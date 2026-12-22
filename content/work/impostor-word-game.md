---
slug: impostor-word-game
title: "Impostor: teaching a model to write fair hints"
date: "2025-11"
order: 2
kind: ai
summary: "A pass-the-phone party game. The code was the easy part. The game only works if every hint is vague enough to be fair and specific enough to bluff with, so I wrote that judgment down as a prompt."
stack: [React, Vite, Tailwind CSS, Framer Motion, PWA, Prompt design]
demo: "https://lawynnj.github.io/impostor-word-game/"
demoLabel: "Play it"
source: "https://github.com/lawynnj/impostor-word-game"
---

Everyone gets the same secret word except one player, the impostor, who only gets a hint. You go around the table describing the word without giving it away, then vote on who was bluffing.

## The problem is the hint

If the word is *Apple* and the hint is *Red fruit*, the impostor knows the answer. If the hint is *Food*, they have nothing to say. Either way the round is over before it starts, and a language model asked for "word pairs with hints" will happily write both.

So the [prompt](https://github.com/lawynnj/impostor-word-game/blob/main/prompts/word_pair_generator_prompt.md) explains the game first, then what a hint is for, and then gives one rule the model can apply to any word:

> The hint should be a sub-category or a shared attribute. It should narrow down the possibilities, but still apply to multiple things.

It backs the rule with failures as well as successes, each with the reason:

| Secret word | Hint | Verdict |
| --- | --- | --- |
| Apple | Food | Useless, same as the category |
| Apple | Red fruit | Too specific |
| Apple | Fruit | Good, could be a banana or an orange |
| Harry Potter | Boy wizard | Too specific |
| Harry Potter | Fantasy film | Good, could be Lord of the Rings |

The model returns JSON in the shape the game already reads, so a reviewed batch can go straight into the deck.

## One rule didn't fit every category

For NBA players the general rule isn't enough. "Guard" is technically a shared attribute, and it's a dull hint. That category has [its own prompt](https://github.com/lawynnj/impostor-word-game/blob/main/prompts/nba_word_pair_generator_prompt.md), which asks for awards, draft status and achievements, limits the players to ones casual fans know, and rules out bare positions. *Ja Morant* becomes *Rookie of the Year*, which could be half a dozen people.

## What it is today

- 159 cards in 7 categories, for 3 to 12 players on one phone.
- It installs to the home screen as a progressive web app and works offline.
- There is no model running in the game. The deck is written ahead of time and checked in, so a round costs nothing and never waits.

## What I'd fix next

Some of the first cards, from before the prompt existed, break its rule: *Pizza* still has the hint *Food*. A hint that repeats its category is easy to catch in code, so that check belongs in the build. After that comes online play with a game code, which is already [written up as requirements](https://github.com/lawynnj/impostor-word-game/blob/main/impostor-game-reqs.md).
