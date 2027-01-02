---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 144f00be6202b9686291478233eebd90dff6983e57c80dfa515e25b1f7d3fe97
title: Change Event Storage and Delivery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-subscribe-delivery.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-delivery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c917b9768dd542f642cac36a4b105b048b1001b0c2a13f1c57fd820a3148a7d
products:
  - Salesforce Platform
---

# Change Event Storage and Delivery

Change events are stored temporarily and subscribers can retrieve them during the retention window. The order of events delivered is based on the order of the corresponding committed transactions. Users with the proper permissions can receive events on a channel.

## Temporary Storage in the Event Bus

Change events are based on platform events and share some of their characteristics for storage. Change event messages are stored in the event bus for three days. You can retrieve stored event messages from the event bus. Each event message contains the `ReplayId` field, which identifies the event in the stream and enables replaying the stream after a specific event. See [Event Message Durability](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html) in the *Pub/Sub API Developer Guide*.

## Order of Events

The order of change events stored in the event bus corresponds to the order in which the transactions corresponding to the record changes are committed in Salesforce. If a transaction includes multiple changes, like a lead conversion, a change event is generated for each change with the same `transactionKey` but different `sequenceNumber` in the header. The `sequenceNumber` is the order of the change within the transaction.

When Salesforce receives a change event, it assigns a replay ID value to it and persists it in the event bus. Subscribers receive change events from the event bus in the order of the replay ID.

## User Permissions Required

The subscriber must have one or more of the following permissions depending on the subscription channel: View All Data, View All Users, and View All Records for an object. See [Required Permissions for Change Event Subscribers](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-perms.md).

**See Also**  


-   [Transaction-Based Replication Steps](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-replication-steps.md)

