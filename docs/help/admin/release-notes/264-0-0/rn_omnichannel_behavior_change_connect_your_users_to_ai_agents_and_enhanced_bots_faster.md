---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d303c8b063c376c0fe2e6028bd48f22e89de70ce7708e71f32c8bc92f91847c7
title: Connect Your Users to AI Agents and Enhanced Bots Faster
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_omnichannel_behavior_change_connect_your_users_to_ai_agents_and_enhanced_bots_faster.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_behavior_change_connect_your_users_to_ai_agents_and_enhanced_bots_faster.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c584ff6e21c21d0aaf97ffe1bce598b9d40b3ba15e344b185d783f6157e63e54
description: Eliminate unnecessary communication steps when routing conversations to bots. Conversations skip the pending service routing process and move directly to an opened state. Your users receive immediate responses because bots join conversations without waiting for synchronous confirmation.
products:
  - Cross Cloud
release: "264"
---
# Connect Your Users to AI Agents and Enhanced Bots Faster

Eliminate unnecessary communication steps when routing conversations to bots. Conversations skip the pending service routing process and move directly to an opened state. Your users receive immediate responses because bots join conversations without waiting for synchronous confirmation.

**Where:** This change applies to Agentforce AI Agents and Enhanced Bots across Messaging, Service Email, and Contact Center.

**When:** This change was generally available in Release 264. In Release 262, it was enabled on request.

**How:** This update is enabled by default. When routing to bots, Omni-Channel doesn't create a PendingServiceRouting (PSR) record. Instead, it creates an Agent Work record directly in the Opened state. If you have built logic that depends on PSR when routing to bots, that logic no longer runs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Review your automations and reports on AI agent work.

This change affects orgs that route messaging to Enhanced Bots or Agentforce agents through Omni-Channel and that built custom automation or reports on the Agent Work or PendingServiceRouting objects. Routing to human service reps isn't affected.

AI agent work skips the intermediate routing steps, so automation and reports built around the previous two-step process behave differently for AI agent work. Review the following changes before this update reaches your org.

Behavior Change when Routing to Bots    
| Area | Before | Now | What to Check |
| --- | --- | --- | --- |
| PendingServiceRouting record | A PendingServiceRouting record is created for the AI agent's work. | No PendingServiceRouting record is created. | Apex triggers, flows, validation rules, and Change Data Capture subscriptions on PendingServiceRouting don't run for AI agent work. |
| Agent Work status on creation | The Agent Work record is created as Assigned, then moves to Opened when accepted. | The Agent Work record is created directly as Opened. | Automation that keys off the Assigned status or the Assigned-to-Opened transition on Agent Work doesn't run for AI agent work. |
| Agent Work owner | The owner is set to the routing queue as part of assignment. | The owner isn't reassigned to a queue. | Automation on owner change (triggers, flows, workflow rules, validation rules) doesn't run, and no owner entry is written to the Agent Work field history. |
| PendingServiceRouting field on Agent Work | Populated with the related routing record. | Empty (null) | Formula fields, flows, and reports that reference this field return no value for AI agent work. |
| Change Data Capture events | Two Agent Work change events fire (create, then update). | One Agent Work change event fires (create). | Event-driven flows and Pub/Sub API subscribers receive a single event instead of two. |
| AI agent doesn't respond in time | The work is Declined. | The work is Failed, and the messaging session returns to Waiting. | Reports and automation that track the Declined status see Failed instead. |