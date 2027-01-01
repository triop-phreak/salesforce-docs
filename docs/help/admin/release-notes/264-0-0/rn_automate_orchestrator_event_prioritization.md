---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7434b7e7cbee5195bea3c0b187bc2a2d310dfc5aa60387613a2719f85eeebdab
title: Orchestration Runs Now Route Record-Change Events to a Dedicated Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_orchestrator_event_prioritization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_event_prioritization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d31ba2befa709c442fdd0d67af6e649c3340bd78be6af736ce7938b9fae3b625
description: Orchestration runs now route record-change events to a dedicated channel, reducing traffic in the step-completion channel. Previously, orchestration runs listened to a single platform event channel containing both record-change events and step-completion events. When bulk data operations triggered thousands of record-change events, step-completion events for steps completed after that bulk update were queued behind them. Sharing the queue stalled completion of some work items and delayed orchestration progress. This change is automatic and requires no configuration.
products:
  - Cross Cloud
release: "264"
---
# Orchestration Runs Now Route Record-Change Events to a Dedicated Channel

Orchestration runs now route record-change events to a dedicated channel, reducing traffic in the step-completion channel. Previously, orchestration runs listened to a single platform event channel containing both record-change events and step-completion events. When bulk data operations triggered thousands of record-change events, step-completion events for steps completed after that bulk update were queued behind them. Sharing the queue stalled completion of some work items and delayed orchestration progress. This change is automatic and requires no configuration.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions.