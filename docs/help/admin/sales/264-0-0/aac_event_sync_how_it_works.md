---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 274d78e215a169d8bc92a9481a4c485d3602208faba6509465e0a0bd89f93a59
title: How Events Sync with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_event_sync_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f298257ace9a4e38f212bd590af1e8958cb1158944badb47f124a3cd4a21fa
description: Learn how Einstein Activity Capture matches your Microsoft or Google events with relevant Salesforce events, leads, and contacts. Also, learn what we do when we can’t resolve a match, which events we sync, and how often.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Events Sync with Einstein Activity Capture

Learn how Einstein Activity Capture matches your Microsoft or Google events with relevant Salesforce events, leads, and contacts. Also, learn what we do when we can’t resolve a match, which events we sync, and how often.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

## Which Events Sync and How Are They Matched?

Einstein Activity Capture checks to see whether an event with the same subject, date, and start and end times exists in both Salesforce and Microsoft or Google. If events match, they’re mapped to each other and begin to sync between applications. If no events match, a new event is created, and the two are mapped to sync between your external calendar.

Because recent events are the most relevant to you, after your Salesforce admin initiates sync, Einstein Activity Capture attempts to match only:

- New Salesforce events after you create them or existing Salesforce events after you update them.
- New and existing Microsoft or Google events that fall within the filter and sync settings set by your admin.

Event sync can take a day or more. Some factors can impact sync wait time, such as:

- When many users are set up to start syncing around the same time
- When sync is pending for a significant number of events

Einstein Activity Capture syncs up to 50,000 events per user. If you have more than 50,000 events that meet the event sync filters set by your admin, an additional nonsyncing event is picked up for sync only when one of the 50,000 stops syncing.

An event stops syncing if a user deletes the event, if the event has occurred and no longer meets past event sync filters, or if an event sync issue occurs.

When meeting organizers are part of user-level event sync configurations, organizer-created events sync only after organizers connect their mail account and complete onboarding. Until that occurs, the organizers’ events don’t sync, and also don’t sync for user attendees they invite. See “How Do Events Sync When the Organizer Isn’t in a Syncing Configuration?” in [How Event Attendees Sync with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_attendees.htm&type=5&language=en_US).

## Sync Conflicts

If a change you made in Salesforce didn’t sync to your external calendar, you could have experienced a sync conflict. Sync conflicts occur when at least one of these conditions is true.

- You’re set up to sync events both ways.
- You, another user with access, or an automated action updates the event in both your external application and Salesforce before Einstein Activity Capture syncs the change.

If a sync conflict occurs, Einstein Activity Capture gives preference to the change made in your external calendar. If automatic, mass event updates are made from your external calendar or Salesforce, you experience sync conflicts more often. Companies usually make mass event updates when admins or developers set up automation or create custom API calls.

## Unresolved Events

After syncing, events that can’t be related to a lead or contact are added to the Unresolved Items list in your personal settings in Salesforce. From there, you can choose which Salesforce leads or contacts to relate to the synced event. Or you can remove the event from the list and opt not to relate a record.

When the Relate Synced Events to Salesforce Records setting is enabled, synced events aren’t added to the Unresolved Items list. See [How Events Are Automatically Related to Contacts or Leads](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_auto_relate.htm&type=5&language=en_US).

## Custom Fields

Einstein Activity Capture doesn’t sync custom fields between applications.

## Deleting Synced Events

When the Remove Deleted Events setting is enabled in a configuration, deleted events sync between your Salesforce calendar and external calendar. If an event is deleted in one calendar, it’s also deleted in the other calendar, but only if the event is mapped between calendars. When you reset Einstein Activity Capture or reset a user, the mapping breaks between any events scheduled before the reset. If a user who has been reset deletes a previously scheduled event on one calendar, the event is not deleted from the other calendar.

If a user deletes a syncing Microsoft event from another user’s Microsoft calendar, the counterpart isn’t deleted in Salesforce.

## Changing Event Owner

Users can’t change event ownership directly in Microsoft Exchange or Google accounts. To change event ownership in Salesforce between users who sync events outbound or bidirectionally is a two-step process.

- The original owner deletes the event in Microsoft or Google.
- The original owner recreates the event with the second user as the owner.

If the event’s original owner belongs to an Einstein Activity Capture configuration with Advanced Setting called **Remove deleted events** enabled, the original event gets deleted from their calendar.

If the event’s original owner doesn’t belong to an Einstein Activity Capture configuration with **Remove deleted events** enabled, the event remains on their Microsoft or Google calendar.

#### See Also

- [Events and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_guidelines_sync.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your event data after it’s captured.")