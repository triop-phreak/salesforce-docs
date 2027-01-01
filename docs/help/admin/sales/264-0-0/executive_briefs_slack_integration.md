---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cd85dddb076bd7e5a0e2e3d7b1cf16b9be9cbd9a5d2f894bdc962ef7f2e10c5
title: Deliver Executive Briefs to Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/executive_briefs_slack_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.executive_briefs_slack_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a91cb083742bd8573dfac8b21e948b5f59e15a14d633e8f7675d6f38b20b7ce8
description: Executive Briefs delivers each scheduled brief to a subscriber's Slack account as a canvas.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Deliver Executive Briefs to Slack

Executive Briefs delivers each scheduled brief to a subscriber's Slack account as a canvas.

## Before You Begin

Your org needs a Slack connection set up before Executive Briefs can deliver to Slack. See [Set Up Executive Briefs](https://help.salesforce.com/s/articleView?id=sales.executive_briefs_setup.htm&release=264.0.0&type=5 "Set up Executive Briefs so you receive a scheduled, consolidated summary of sales insights in Slack. Admins can configure prerequisites, assign permissions, and create briefs from Salesforce Go setup.") for setup steps.

## How Slack Delivery Works

Each subscriber gets their own copy of a brief, generated individually so they see only the insights they're entitled to. When a brief runs for the first time for a subscriber, Executive Briefs creates a new Slack canvas for them.

On every following scheduled run for that same brief and subscriber, you receive a new brief canvas based on current insights.

## What a Subscriber Sees

A brief canvas includes:

- A title
- An executive summary
- One or more findings, each with a title and supporting text
- Quotes that support each finding, with a link back to the source opportunity, conversation, and date
- A summary section
- A references list

## Considerations

- Subscribers can't view, modify, or delete brief configuration details, such as the brief's name, schedule, or the list of other recipients.
- If a subscriber has no qualifying insights for a scheduled run, they receive a notification stating that no insights were found.