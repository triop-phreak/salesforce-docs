---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36eaaa9f8274e64bf7b2d462b50c453ebaa6268277c3e3dfc13d30358a1604a8
title: Flow Approval Processes Now Route Record-Change Events to a Dedicated Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_automated_approvals_event_prioritization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_event_prioritization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81278a8bc40e324c3a652500b359f9782f94f27494b9b274c5d73c278a47b09e
description: Running flow approval processes now route record-change events to a dedicated channel, reducing traffic in the step-completion channel. Previously, running flow approval processes listened to a single platform event channel containing both record-change events and step-completion events. When bulk data operations triggered thousands of record-change events, step-completion events for steps completed after that bulk update were queued behind them. Sharing the queue stalled completion of some approval work items and delayed the progress of running flow approval processes. This change is automatic and requires no configuration.
products:
  - Cross Cloud
release: "264"
---
# Flow Approval Processes Now Route Record-Change Events to a Dedicated Channel

Running flow approval processes now route record-change events to a dedicated channel, reducing traffic in the step-completion channel. Previously, running flow approval processes listened to a single platform event channel containing both record-change events and step-completion events. When bulk data operations triggered thousands of record-change events, step-completion events for steps completed after that bulk update were queued behind them. Sharing the queue stalled completion of some approval work items and delayed the progress of running flow approval processes. This change is automatic and requires no configuration.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions.