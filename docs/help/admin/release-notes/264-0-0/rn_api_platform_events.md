---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e2bcbd0dce6b35ecdd8ab7629d902dd0638f9b3ddad1b50631fc9f69544952a
title: New and Changed Standard Platform Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_platform_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_platform_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dba870534c03f4fbe1317a536383295d18f6e742f8dda37ce5d9a54e39ebb2ec
description: Receive real-time notifications from Salesforce by subscribing to the channels of these new and changed standard platform events.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Standard Platform Events

Receive real-time notifications from Salesforce by subscribing to the channels of these new and changed standard platform events.

## Commerce

Be notified when a shopper abandons their shopping cart

Subscribe to WebCartAbandonedEvent to receive notifications related to abandoned carts.

## Industries

Be notified when the process to create detailed event records for object milestones is complete

Subscribe to ObjectMilestoneCreatedEvent to receive notifications when an object milestone is created.

Be notified when the process to create event records for object milestones is complete

Subscribe to ObjectMilestoneCreatedDtlEvent to receive notifications when an object milestone is created.

## Security, Identity, and Privacy

Be notified when an irregular query is made to your org, such as querying from a new network, location, or browser.

Subscribe to UniveralAnomalyEvent to receive notifications when query anomalies are detected.

## Service

Be notified when quality evaluations occur across voice, messaging, and cases

Subscribe to AgentQltyEvalEvent to receive notifications when agent interactions are evaluated.