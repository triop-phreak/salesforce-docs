---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb994d0c5d5ba1e6c5bf04e04982462ae6ed4ac61ddd924f0c24344f0f367f35
title: Event Attendee Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_event_attendee_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_attendee_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4b70f68232b0774c88a96e8ce6f682ac096bac9d09c28a6074076aeef71dec9
description: If you sync events with Lightning Sync, invited contacts, leads, and other Salesforce users sync to Microsoft® Exchange or Google calendars. Events sync for the organizer and attendees according to the sync direction that Salesforce admins have set for the organizer.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Event Attendee Sync

If you sync events with Lightning Sync, invited contacts, leads, and other Salesforce users sync to Microsoft® Exchange or Google calendars. Events sync for the organizer and attendees according to the sync direction that Salesforce admins have set for the organizer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note In Lightning Experience, people you invite to meetings are referred to as “attendees.” In Salesforce Classic, those same people are called “invitees.” Here, to keep things simple, we refer to attendees only, but the user experience is the same in both interfaces.

## When Do Attendees Sync?

Event attendee details automatically sync when:

- The event organizer is a Salesforce user in your org who’s been set up to sync events with Lightning Sync.
- The event attendee is a Salesforce user, contact, or lead.

For example, when syncing organizers create events in Salesforce, organizers can invite attendees who are Salesforce users, contacts, or leads only, and the attendee field syncs. External attendees must be invited to events from organizers’ external Microsoft or Google calendars. In these cases, the attendee field doesn’t sync to Salesforce.

When syncing organizers create events from their external calendars, organizers can invite any attendee. If the attendee’s email address must match the email address of a Salesforce user, contact, or lead, the event syncs to Salesforce. If the attendee matches multiple email addresses in Salesforce, Lightning Sync gives matching preference first to users, then to contacts, and last to leads. For example, if an attendee’s email address matches both a contact and a lead, the matching contact syncs as the attendee. If the attendee’s email address doesn’t match a Salesforce user, contact, or lead, the attendee field doesn’t sync to Salesforce.

Lightning Sync syncs up to 50 attendees per event.

## How Do Syncing Organizers and Attendees Experience Syncing Events?

In Salesforce, syncing organizers and attendees experience the same events differently.

- A syncing organizer can see and edit any event field. Any changes an organizer makes to the event are visible to attendees.
- An attendee can see event details but can edit only the event reminder or mark the event as private. If an attendee deletes the event from Salesforce calendar, the event is removed from the attendee’s Salesforce calendar only. The attendee’s name is saved on the event in both the Created By and Last Updated By fields.

Events sync for both the organizer and attendees according to the sync direction admins have set for the organizer. For this reason, it’s best when admins set up event sync for whole teams, rather than individuals. Otherwise, when a nonsyncing organizer invites a syncing attendee, the attendee experiences some unexpected sync behavior. Sometimes, events don’t sync at all. To learn more, review the attendees section in [Considerations for Syncing Events](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_considerations_events_general.htm&release=264.0.0&type=5 "Familiarize yourself with these considerations for syncing events with Lightning Sync.").

## How Are Event Invitations Sent to Attendees?

Event invitations and cancellations for syncing events are emailed to attendees from Exchange or Google, not from Salesforce.

Attendee responses to event invitations never sync from Salesforce to Exchange or Google. In Lightning Experience and the Salesforce mobile app, it isn’t possible for attendees to respond to event invitations. To avoid overwriting attendance statuses in Salesforce Classic, [users can learn where to respond to event invitations based on their set sync directions](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_user_exchange_respond_events.htm&type=5&language=en_US).

#### See Also

- [Considerations for Syncing Events](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_considerations_events_general.htm&release=264.0.0&type=5 "Familiarize yourself with these considerations for syncing events with Lightning Sync.")
- [Considerations for Using Events in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.creating_events_lex.htm&release=264.0.0&type=5 "Keep in mind these considerations for creating, updating, and owning events in Lightning Experience.")
- [Define Lightning Sync for Microsoft® Exchange Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.")
- [Respond to Event Invitations from Your Microsoft or Google Calendar](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_user_exchange_respond_events.htm&release=264.0.0&type=5 "To avoid overwriting your attendance status when syncing with Einstein Activity Capture or Lightning Sync, consider your sync direction before you accept and decline event invitations.")