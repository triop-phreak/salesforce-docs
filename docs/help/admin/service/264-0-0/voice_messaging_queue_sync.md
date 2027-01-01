---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f04275541297d3c3cc26b7d718624f9678371d4d9dfe36c357372d59f4e41b51
title: Messaging Queue Support for Amazon Connect Contact Center Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_messaging_queue_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_messaging_queue_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94767fe69e98705cac598032918e151711416b1caf751bd278c66204592ed0de
description: When you add or remove queues from a contact center group, Salesforce automatically updates the associated Amazon Connect routing profile with the correct Voice, Chat, or both channels based on the queue’s supported objects.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Messaging Queue Support for Amazon Connect Contact Center Groups

When you add or remove queues from a contact center group, Salesforce automatically updates the associated Amazon Connect routing profile with the correct Voice, Chat, or both channels based on the queue’s supported objects.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

## Supported Queue Types

When you set up queues for your Amazon Connect contact center, each queue can handle one or more channel types based on the objects assigned to the queue.

  
| Queue Type | Supported Objects | Amazon Connect Channels |
| --- | --- | --- |
| Voice Only | VoiceCall | Voice |
| Messaging Only | MessagingSession | Chat |
| Mixed (Voice and Messaging) | VoiceCall, MessagingSession | Voice, Chat |

## How Channel Synchronization Works

When queue management is enabled, Salesforce automatically synchronizes the correct channel settings with Amazon Connect routing profiles. You don’t have to update routing profiles manually in Amazon Connect.

- Adding a queue to a contact center group: Salesforce reads the queue’s supported objects and updates the associated Amazon Connect routing profile with all correct channels enabled. For example, if the queue supports both VoiceCall and MessagingSession, both Voice and Chat channels are enabled on the routing profile.
- Removing a queue from a contact center group: Salesforce removes all channel mappings for that queue from the routing profile. If the removed queue was the only source of a particular channel (for example, Chat), that channel is removed from the routing profile.

Changes synchronize one way, from Salesforce to Amazon Connect. Changes made directly in Amazon Connect aren’t pushed back to Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Don’t modify the supported objects (VoiceCall or MessagingSession) on a queue while it’s assigned to a contact center group. Changing the supported objects directly can cause incorrect channel mappings in the associated Amazon Connect routing profile. To update a queue’s supported objects, first remove the queue from the contact center group, make the changes, and then add the queue back.

## Import Flow for Messaging Queues

The import maps all queue types from Amazon Connect into Salesforce, including Messaging Only and Mixed queues. During import, Salesforce associates the appropriate supported objects (VoiceCall, MessagingSession, or both) with each queue based on the Amazon Connect routing profile’s channel configuration.

The import processes routing profiles in batches of 10 to comply with Amazon Connect’s API rate limits. When the import is complete, you receive an email notification.

These are the requirements to use import flow for messaging queues:

- Enable queue management in your Amazon Setup settings.
- Use contact center version 22.0 or later for messaging queue support.

## Maximum Concurrent Chats

For contact center groups that support both voice and messaging, you can configure the maximum number of chat sessions a rep can handle simultaneously. This setting appears in the contact center group details and applies to all reps assigned to the group.

- The valid range is from 1 through 10 concurrent chat sessions per rep.
- Voice capacity is always 1 and can’t be changed. Reps can handle only one voice call at a time, regardless of this setting.
- The maximum concurrent chats value syncs with the corresponding Amazon Connect routing profile’s chat concurrency setting.

## Considerations

- You can associate up to 10 queues with a contact center group.
- Mixed queues route both voice calls and messaging sessions through the same queue. Configure the maximum concurrent chats setting for each contact center group to control how many chat sessions reps in that group can handle at the same time.
- The import batches 10 routing profiles per request. Larger contact centers with many routing profiles take longer to import.
- After import, check whether the supported objects on each queue match the expected channel configuration.

- **[Import Messaging and Mixed Queues from Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_import_mes_mix_queue.htm&release=264.0.0&type=5)**  
    Import Amazon Connect queues that handle messaging, voice, or both into your Salesforce contact center. The import creates contact center queues with the correct supported objects based on each routing profile’s channel configuration.