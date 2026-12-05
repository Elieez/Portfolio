---
title: Designing AktieKoll's alert pipeline
date: 2026-05
project: AktieKoll (side project)
tags: side project, GitHub Actions, alerts
disclosure: public
summary: How AktieKoll turns Finansinspektionen's insider-trade data into email and Discord alerts.
draft: true
---

<!-- DRAFT: the facts below come from the AktieKoll project description. Add your own
     reasoning and a real self-review, then remove `draft: true` to publish. -->

## Context

AktieKoll tracks Swedish insider trades published by Finansinspektionen. Users follow up to three companies and want to hear about new trades without checking the site.

## What I did

- A GitHub Actions workflow runs every 6 hours and fetches the latest trades.
- Each transaction is matched to a stock ticker through a PostgreSQL company table, and only new records are saved.
- A separate monthly job keeps the company table in sync.
- Followers of a company are notified by HTML email or a Discord webhook, and each channel can be toggled per user.

## Trade-offs

[Why a scheduled job instead of an always-on worker? What does a 6-hour delay cost users?]

## Self-review

> **@elie · now**
> [A question about one of these decisions.]
>
> > **@elie · at the time**
> > [Your reasoning back then.]

[✓ verdict]
