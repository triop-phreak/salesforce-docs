---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d0c9dc8cb86c1fe1603f99db0f6bb4a142184409819a9e2ccb6eb90f18f035f
title: Catch Up on Active Customer Interactions with Conversation Catch-Up in Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_ccu.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_ccu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 696718f7551a6c870b483c0746a07d4bc4bde1a446dfe05de42d4b5c846b1aa9
description: Help your reps get up to speed on ongoing messaging sessions without reading through an entire transcript. Conversation Catch-Up surfaces an AI-generated summary card in Service Assistant that captures the key points of an active conversation. When a messaging session is transferred, the rep who takes over sees a summary card and picks up right where the previous rep left off.
products:
  - Cross Cloud
release: "264"
---
# Catch Up on Active Customer Interactions with Conversation Catch-Up in Service Assistant

Help your reps get up to speed on ongoing messaging sessions without reading through an entire transcript. Conversation Catch-Up surfaces an AI-generated summary card in Service Assistant that captures the key points of an active conversation. When a messaging session is transferred, the rep who takes over sees a summary card and picks up right where the previous rep left off.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Einstein for Service, Agentforce for Service, or Agentforce 1 add-ons. Conversation Catch-Up requires the Service Planner and Adaptive Experience add-on licenses.

**Feature support:** Conversation Catch-Up is available in Service Assistant for Messaging.

**When:** This feature is available as part of the Winter ‘27 release.

**Who:**

- To set up Conversation Catch-Up in Service Assistant, Salesforce admins need these permission sets:
    - Service Planner Builder
    - Work Summaries User
    - View Conversation Catch-Up
- To use Conversation Catch-Up in Service Assistant, service reps need these permission sets:
    - Service Planner User
    - Work Summaries User
    - View Conversation Catch-Up

**Why:** Conversation Catch-Up brings the summary together with the other Service Assistant features your reps rely on, so they work from a single resolution workspace instead of jumping between separate components on the page. A summary card appears in Service Assistant when:

- A service rep accepts a transferred messaging session.
- A service rep accepts a messaging session from a bot or queue.
- A supervisor clicks **Monitor** from the Omni Supervisor dashboard to respond to an escalation or a service rep's flag raise.

**How:** Conversation Catch-Up is available for Service Assistant without completing the full Service Assistant setup, including creating a Service Assistant agent. The only Service Assistant-specific setup required to access Conversation Catch-Up in Service Assistant is to turn on Service Assistant for Messaging from the Customize Experience by Object section on the Service Assistant setup page, and then add the Service Assistant component to the record page. Afterward, turn on Conversation Catch-Up for Service Assistant on the Einstein Work Summaries setup page.

![Conversation Catch-Up for a messaging session](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_ccu_msg_ex.png)