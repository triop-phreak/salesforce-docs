---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87c71cd922f4110cd304d41c8a6fbdbd430a67bc995f23e091b4862476b2ec5c
title: Considerations for Using Events in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/creating_events_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.creating_events_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5369a2b52c0c519f274ef267c686603cbf81c0d60e149f95115e549afb6e64d4
description: Keep in mind these considerations for creating, updating, and owning events in Lightning Experience.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using Events in Lightning Experience

Keep in mind these considerations for creating, updating, and owning events in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>All</strong> Editions except <strong>Personal</strong> and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

## Activity Reminders

- You can’t set reminders from New Event global actions, even if your admin adds the Reminder Set field to the global action layout.
- Lightning Experience activity reminders refresh every 10 minutes. As a result, users must save changes that impact reminders at least 10 minutes before the reminder time. For example, to schedule a reminder 1 hour before an event, users must save changes at least 1 hour and 10 minutes before the event. Otherwise, users can experience limitations such as:
    - Users update their time zone settings and reminders appear at the time scheduled in the original time zone.
    - Event organizers invite attendees outside of the refresh cycle and attendees don’t get the reminder.
    - Events can sync to Salesforce (from Google Calendar™ or Microsoft® Exchange) outside of the refresh cycle and attendees don’t get the reminder.

## Attendees

- The people you invite to your events are called attendees in Lightning Experience and the Salesforce mobile app. In Salesforce Classic, they’re called invitees.
- Users get the Attendees field when admins add it to Event page layouts or quick actions layouts for events.
- The Attendees field isn’t supported for compact layouts.
- The Attendees field can't be renamed.
- The Attendees field isn’t available on the activity timeline.
- Attendees see their name in the Assigned To field.
- An event attendee can't change the event type.

## Event Series

Events that repeat have different names and behavior depending on where you create them. In Lightning Experience and the Salesforce mobile app, they’re called event series. In Salesforce Classic, they’re called recurring events. Edit repeating events in the user interface where they were created.

- If you enabled platform encryption for Event Description, event series created during Winter ’19 aren’t automatically encrypted. To encrypt series created during Winter ’19, edit the event series. Events that are updated to fall outside the series pattern aren’t encrypted with the series. To encrypt these exceptions to the series, edit the individual occurrence.
- Some series are initially projected in Salesforce and only visible on your calendar later. As a result, even after refreshing, sometimes you don’t see all events from the series on your calendar immediately after saving. You can experience similar delays when deleting or editing your events.
    - If you schedule a series that lasts longer than 365 days, you can see events that are scheduled within the next 365 days. To see subsequent events in the series, check your calendar when those events are within 365 days of occurring.
    - If you schedule a series that starts more than 365 days in the future, only the first occurrence shows on the calendar. The additional occurrences show on the calendar when they fall within the next 365 days.
    - If your admin has enabled shared activities, some events from the series can take a few moments to appear on your calendar. With shared activities, you can associate multiple contacts or one lead to your events.
- You can add related files and notes to individual events in a series but not the series as a whole.
- Events in a series can't overlap with other events in the series.
- If you create a series in Lightning Experience, you can't update or delete the series from Salesforce Classic.
- You can’t edit the start date of a series. Instead, delete the series and recreate it with a new start date.
- When editing an event in a series, you can’t turn off the Repeat checkbox.
- When you change a past event in a series, only that past event changes. When you change one future event, all future events in the series also change though past events remain unchanged.
- You can’t edit the series from events that fall outside of the series pattern.
- You can’t delete a series from an event that is edited to occur before the original start date of the series.
- You can delete individual events that are a part of a series only from the event's detail page.
- Attendees can delete individual events only.
- If you edit any of these fields for an event series, events that fall outside of the series pattern are updated along with the series. Previous changes to those events aren’t kept and deleted events are recreated.
    - All-day event checkbox
    - Start or end time
    - Recurrence pattern
    - Recurrence start or end date
- If you change a field on a single event and then change that field on the series, the series change overrides the change to the single event.
- A single series event can last up to 14 days unless your admin has enabled limits for event duration. In that case, you can’t create an event that lasts more than 24 hours.
- Editing the Assigned To field for an event series doesn’t update events that fall outside of the series pattern. Reassign these events to the new owner individually.
- If you schedule a series with events occurring more than 180 days in the past, not all events in the series show on your calendar. You can see the first event in the series and events that occur within 180 days of the current date.
- If you view a deleted event series from the Recycle Bin, you see an item that represents the series pattern. It isn’t an event in the series. If you restore this item and don't see the series event on your calendar, try restoring another event in the Recycle Bin.
- If you have a custom field on an Event with a unique constraint, this constraint is enforced across all instances of a recurring series.
- Validation rules with errors can disrupt event series creation. To make sure your series show all events, test validation rules against single events and event series.

## Dragging to Edit Events

In Lightning Experience, no admin setup is required to turn on calendar dragging. However, dragging events is different than in Salesforce Classic.

- Users can drag events and other records that they’ve added to calendars to reschedule them. However, users can’t drag a contact or lead onto the calendar to create a meeting with that person.
- Users can’t drag all-day events onto time slots to add start and end times. Likewise, users can’t drag events to make them all-day events.
- Users can’t drag event series or recurring events to new time slots on the Lightning Experience calendar.

## Export Events

You can’t create an event for another calendar application using the Export Event (formerly Add to Outlook) button. However, if you're set up to sync events using Einstein Activity Capture or Lightning Sync, events you create and edit from Lightning Experience or any of the Salesforce mobile apps sync to Microsoft® calendars or Google Calendar™ automatically.

## Invitations

To send event invitations to attendees for events created in Lightning Experience or the Salesforce mobile app, you’re required to set up event sync using Einstein Activity Capture or Lightning Sync. See [Set Up Users to Send Invitations to Attendees from Lightning Experience and the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=sales.customizeactivities_event_invite_lex.htm&release=264.0.0&type=5 "Setting up event invitations in Lightning Experience and the Salesforce mobile app requires one of our Microsoft® or Google integration products: Einstein Activity Capture or Lightning Sync.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

- Invitations initiated in Lightning Experience and the Salesforce mobile app are emailed to attendees from Microsoft® Exchange or Google Calendar™.
- Invitations initiated or updated from Lightning Experience and the Salesforce mobile app are always sent to attendees. Any edits to events also send updates to attendees.
- Users can’t respond to event invitations from Lightning Experience or the Salesforce mobile app.
- Users can respond to invitations from Salesforce Classic, but this action isn’t recommended for Einstein Activity Capture or Lightning Sync users syncing events in certain directions. See [Respond to Event Invitations from Your Microsoft or Google Calendar](https://help.salesforce.com/articleView?id=lightning_sync_user_exchange_respond_events.htm&language=en_US).
- invitations coming from a recurring series created in Lightning Experience should be responded to in Lightning. Responding to the invitation in Classic can cause the response to be overwritten. For example, a user declines their attendance to an event in the series, which removes it from their calendar. But, any subsequent update on the series can recreate the occurrence for the attendee, and reset their response status back to "New."