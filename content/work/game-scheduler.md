---
slug: game-scheduler
title: Poker game scheduler
date: "2021-01"
order: 10
kind: earlier
summary: "Friends vote on a date, time and buy-in, and everyone gets an email when it's settled and again on game day. My first event-driven system on AWS."
stack: [TypeScript, React, GraphQL, AWS Lambda, DynamoDB, SNS]
source: "https://github.com/lawynnj/game-scheduler"
---

## The problem

A few friends and I started playing poker regularly and scheduled every game in an Instagram chat. As the organizer I would post dates, times and buy-ins, count the likes, announce the winner and send reminders through the week.

Most polling apps that covered this wanted a paid subscription, and we needed very little. I had also been keen to learn about microservices, so I built it.

## What it does

1. The organizer signs in and creates a poll with dates, times and buy-in amounts.
2. Players open a shared link and vote without an account. They can leave an email address for notifications.
3. When the organizer closes the poll, everyone who left an address gets the details, and a reminder on the day of the game.

## How it works

![Architecture: AppSync writes polls to DynamoDB, a stream triggers Lambda functions, and SNS passes events on to the email service](/images/work/game-scheduler/architecture.webp)

Closing a poll updates one row in DynamoDB. A stream on that table triggers a Lambda function, which publishes to an SNS topic and creates a CloudWatch rule for the day of the game. The rule fires a second function that publishes the reminder. Emails go out through SES from their own function, so sending mail knows nothing about polls.

I took several versions of the diagram to the AWS community on Discord for review before building. The queue and analytics function on the right were designed but never built.

## First sketches

<div class="sketches">
<img src="/images/work/game-scheduler/sketch-1.webp" alt="Paper sketch of the home screen with draft, active and completed polls" width="900" height="1200">
<img src="/images/work/game-scheduler/sketch-2.webp" alt="Second paper sketch of the app's screens" width="900" height="1200">
<img src="/images/work/game-scheduler/sketch-3.webp" alt="Third paper sketch of the app's screens" width="900" height="1200">
</div>
