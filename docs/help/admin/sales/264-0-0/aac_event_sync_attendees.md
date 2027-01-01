---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 510a6bc6d2e23e5261eecd25ce18003a6d952d94940dff52870e28666da258ec
title: How Event Attendees Sync with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_event_sync_attendees.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_attendees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21b087df0d0cbaef10424e6802712e1866ac92957ca3536556f11e88f0246e83
description: Contacts, leads, and Salesforce users sync to Microsoft or Google calendars. Events sync according to the organizer’s sync direction.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Event Attendees Sync with Einstein Activity Capture

Contacts, leads, and Salesforce users sync to Microsoft or Google calendars. Events sync according to the organizer’s sync direction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

## When Attendees Sync

Event attendee details sync when:

- The event organizer is a Salesforce user who is set up to sync events with Einstein Activity Capture.
- The event attendee is a Salesforce user, contact, or lead.

For example, when event organizers create events in Salesforce, they can invite attendees who are Salesforce users, contacts, or leads. The attendee field syncs. Attendees who don’t match to a Salesforce record are external attendees and must be invited to events from organizers’ external Microsoft or Google calendars.

Einstein Activity Capture syncs any combination of users, contacts, and leads up to 50 attendees per event. Track events with more than 50 attendees, such as webinars or large-scale meetings, directly from your external calendar or by using alternative tracking tools.

If an attendee doesn’t match a Salesforce record, their email address is saved to the event record details. This information can only be deleted from the exteranl calendar event, not from the event record.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Users of Chatter-Free can’t be attendees on events. The Chatter-Free license is for users who don’t have Salesforce licenses but need access to Chatter. These users can access standard Chatter items, such as people, profiles, groups, and files, but they can’t, for security reasons, access any Salesforce objects or data.

## How Events Sync for Organizers and Attendees

In Salesforce, event organizers and attendees experience the same events differently.

- Because events sync according to the event organizer’s sync direction, it’s best that admins set up event sync for whole teams, not individuals. Otherwise, when an event organizer who isn’t set up to sync events invites an attendee who is set up to sync events, the attendee experiences unexpected sync behavior. For example, a meeting organizer creates an event in Exchange or Google but isn’t configured to sync events inbound. The organizer invites a user as an attendee of their event. The attendee gets a standalone version of the event on the calendar.
- An event organizer can see and edit any event field. Any change an organizer makes to the event is visible to attendees.
- If an event organizer deletes the event from an attendee’s Microsoft calendar, the counterpart isn’t deleted in the attendee’s Salesforce calendar.
- An attendee can see event details, edit the event reminder, and mark the event as private.
- If an attendee deletes the event from their Salesforce calendar, the event is removed only from the attendee’s Salesforce calendar. The attendee’s name is saved on the event’s Created By and Last Updated By fields.

## How Events Sync When the Organizer Isn’t in a Syncing Configuration

If an event organizer isn’t set up to sync events and attendees are set up to sync events, the attendees experience unexpected sync behavior.

- When the event organizer creates an event in Salesforce, syncing attendees see a standalone version of the event on their Salesforce calendar. The event doesn’t sync from Salesforce to the attendees’ external calendars.
- When the event organizer creates an event in their external calendar, the event syncs from the external calendar to attendees’ Salesforce calendars. In Salesforce, each attendee is the organizer of the event and other attendees aren’t shown. Attendees can edit event fields, but those edits don’t sync to their external calendar. If the organizer updates the event from the external calendar, the organizer’s edits override the attendee’s and sync to Salesforce. That way, the attendee sees the latest meeting details.

## What Happens When the Event Organizer Is Added to a Configuration with Event Syncing

- When an event organizer is set up to sync, a new syncing event is created. The event organizer sees the new syncing event. To prevent duplicates, attendees with a standalone version of the event don't see the syncing event. If an organizer adds new attendees to the new syncing event, attendees with a standalone event see duplicates. All meeting participants are visible on the external calendar event.
- Attendees sometimes see duplicates in Salesforce after admins reset sync for event organizers and attendees.

## How Invitations Are Sent to Attendees

For events created in Lightning Experience or Salesforce mobile app, event invitations and cancellations are emailed to attendees from your email application. For events created in Salesforce Classic, Salesforce sends invitations and cancellations.

Attendee responses to event invitations don’t sync from Salesforce to your external calendar. Attendees can’t respond to event invitations in Lightning Experience and the Salesforce mobile app. To avoid overwriting attendance statuses in Salesforce Classic, see [How to Respond to Event Invitations from Your Microsoft or Google Calendar](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_respond_to_invitations.htm&release=264.0.0&type=5 "To avoid overwriting your attendance status when syncing with Einstein Activity Capture, consider your sync direction before you accept and decline event invitations.").

## How Event Attendees Are Matched as Invitees to Salesforce Records

Attendee email addresses on inbound synced events are checked against and matched to user, contact, and lead records, in that order. On user and contact records, field-level encryption affects whether standard or custom email address fields are checked.

If field-level encryption is enabled for a standard email address field on user or contact records, standard and custom email fields are checked for matches with an attendee.

If encryption is turned off for a standard email address field, only standard email fields are checked for matches on user and contact records. Custom email fields aren't checked.

On lead records, standard and custom fields are always included in the check for attendee email matches.

## What Happens When Attendees Are Removed from a Syncing Event

Attendees can be unintentionally removed from syncing events in these scenarios.

- The organizer is set up for one of these sync directions: Both Ways, Exchange to Salesforce, or Google to Salesforce and a user changes or removes the matching email address from the Salesforce user account, contact, or lead.
- A Salesforce user was configured with a non-primary (alias) email address.

However, original attendees can stay invited to syncing events despite having been intentionally removed when both of these conditions are true.

- The organizer replaces the email address on the Microsoft or Google event with an address that doesn’t match the original Salesforce user, contact, or lead.
- A user adds an email address on the Microsoft or Google event, and the email address matches a record that has an original attendee’s email address in a custom email field.

#### See Also

- [Events and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_guidelines_sync.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your event data after it’s captured.")