---
slug: rehearsal-room
title: "Rehearsal Room, a meeting that interrupts you"
date: "2026-12"
order: 1
kind: ai
summary: "Practise a presentation in front of an AI audience that interrupts. It's a Mac app: the people on the call listen, raise hands and ask hard questions out loud. Silent test modes run a whole meeting without a microphone."
stack: [Swift, SwiftUI, Claude API, ElevenLabs, Claude Code]
demo: "https://claude.ai/artifact/7aQtkRHaQNWPA6iTRXbFKy"
demoLabel: "See the demo"
---

You share your slides and start talking. The people on the call listen, react and put their hands up, and their questions are about what you just said. Afterwards a coach tells you who you convinced and which answer to work on.

The [product site](https://claude.ai/artifact/7aQtkRHaQNWPA6iTRXbFKy) has three questions you can try answering yourself. The app isn't released yet, so its download link is a placeholder.

![The coach's report: two people convinced, one leaning yes, and one answer to work on next](/images/work/rehearsal-room/report.webp)

## The problem

Practising alone never includes the question you didn't expect. A language model can write that question, but one that thinks for several seconds before speaking doesn't feel like a person in a meeting.

## Hiding the wait

- Claude writes a question, and a voice is prepared for it, before the hand goes up. If you've moved on by then, the question is rewritten.
- Replies start playing while the rest of the audio is still arriving.
- If the model fails or goes quiet, scripted questions fill in, so the meeting carries on.

## Testing a conversation

You can't check a conversation by reading the code, and holding a meeting after every change is slow. So the app has silent test modes. They simulate the presenter's speech, run a whole meeting without a microphone, and write down what happened and when.

Pauses needed a fix of their own. The speech recognizer was dropping the first word after a silence, and the app now restores it.

## Scoring the questions

The test modes show that a meeting runs, not that the questions are any good. So I added an eval: 30 fictional moments go through the app's real prompt and code. Code checks the rules, such as staying short, asking one question at a time and keeping quiet when nobody should speak. A second model then judges whether each line is relevant, specific, in character and realistic.

- **Asking two questions at once:** the most common mistake, in 14 of 74 lines. One reworded instruction brought it down to 9 of 73. The runs overlap, so that's likely an improvement, not a proven one, and three of the 30 moments got worse.
- **Speaking too soon:** someone interrupted the agenda in all six of those runs. The prompt now says to stay quiet until there's something to ask about, and in the next three runs nobody did. To check that the fix wasn't tuned to one case, I tried it on eight new openings. The audience made the right call on 5 of 8 before and 8 of 8 after, in all three runs of each.
- **Who checks the judge:** I labelled 15 lines without seeing its verdicts, and we agreed on 14. On the last one, I changed my mind after hearing its reason. That's a start, not proof. I first called all 15 good, after hearing an AI's opinion on three of them, so it doesn't show the judge would catch what I'd reject. It did fail all eight lines written to be bad.

## What went wrong

Long sessions hit the model's output limit, and the coach's review came back unusable. It now has more room, and failures are logged.

## Still open

Turn-taking has been tested with simulated speech, but not yet in a long rehearsal with a real presenter. The audience also still asks two questions at once sometimes, in 5 of the last 69 lines.
