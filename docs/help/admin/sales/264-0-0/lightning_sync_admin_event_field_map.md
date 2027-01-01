---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33276c501f526447581e586136382e7f047b049b4b92e379c3e0b9e1e26594e1
title: Event Field Sync in Lightning Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_event_field_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_field_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b6b11586b2bc3236356fb9c80cc258f66611683deaa13e52dc82c51a2b9e6d
description: When you use Lightning Sync to sync events, fields from your Salesforce events are mapped to the same or similar fields in your external calendar. Learn which fields sync and how fields are mapped between applications by default. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Event Field Sync in Lightning Sync

When you use Lightning Sync to sync events, fields from your Salesforce events are mapped to the same or similar fields in your external calendar. Learn which fields sync and how fields are mapped between applications by default. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales, Service, and Lightning Platform</td></tr></tbody></table>

For customers who sync Salesforce with Exchange, admins can customize how some standard Salesforce fields map to some standard Exchange fields. Admins customize field mappings from sync configurations in Setup. Sometimes admins can’t customize field mappings.

- Admins can’t map custom Salesforce fields.
- Admins can’t customize mappings for all standard Salesforce fields. For example, admins can’t customize mappings for fields that Lightning Sync relies on for matching during the sync process. The table indicates which mappings can’t be customized.

## Default Event Field Mappings for Microsoft Exchange

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d165425e103">Salesforce Field</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d165425e106">Exchange Field</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d165425e109">Customizable Mapping?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165425e112">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">All-Day Event</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">All Day (IsAllDayEvent)</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">All-day events sync to Salesforce as 24-hour events.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Attendees</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">No field label</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">
              <p>The Salesforce Attendees field must be added to the event page layout to see the
                attendees list in Salesforce.</p>
              <p>To understand how the attendees field and attendee responses
                sync, see <a href="https://help.salesforce.com/articleView?id=lightning_sync_admin_event_attendee_sync.htm&amp;language=en_US" target="_blank">Event Attendee Sync</a>.</p>
              <p style="margin-bottom:0;">In
                Outlook, this field is shown as an icon, with a text field to add attendees and mark them
                as required or optional. The API labels for the Exchange fields are RequiredAttendees AND
                OptionalAttendees. Salesforce syncs both Exchange fields with Attendees.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Description</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Notes (Body)</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">Yes</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Duration</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Duration</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">End</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">No field label</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">
              <p style="margin-bottom:0;">In Outlook, this field is shown as an icon, with the options to select an end time or
                day. The API label for the Exchange field is End.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Location</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">No field label</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">Yes</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">In Outlook, this field is shown as an icon, with a text field to add a location. The
              API label for the Exchange field is Location.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Assigned To</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Organizer (Organizer)</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Private</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Private (Sensitivity)</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">The Salesforce field Private syncs with the Exchange field Sensitivity, and Private is
              one of the Exchange field options. Only Private syncs with Salesforce. Only Private shows in
              Outlook.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Reminder Date/Time</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Remind Me (ReminderMinutesBeforeStart)</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">Yes</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">In Outlook, this field is shown as part of the Remind Me field.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Reminder Set</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Remind Me (IsReminderSet)</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">Yes</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">In Outlook, this field is shown as part of the Remind Me field. </td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Repeat</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Repeat (AppointmentType)</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">
              <p>Repeating event details sync only if you enable Lightning Experience, add the Repeat
                field to the Salesforce event page layout, and enable Event series sync on users’ Lightning
                Sync configurations.</p>
              <p style="margin-bottom:0;">In Outlook, this field is shown as Repeat on events from the edit
                page, and Series from the saved event.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Show Time As</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Show as (LegacyFreeBusyStatus)</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">Yes</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">In Outlook, calendar availability is shown as Free, Tentative, Busy, Away, Out of
              office, or Working elsewhere. Outlook Tentative, Busy, and Away sync as Busy in Salesforce.
              Outlook Free and Working elsewhere sync as Salesforce Free, and Outlook Out of office syncs
              as Salesforce Out of office.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Start OR Time</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">No field label</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">
              <p>The Salesforce field Time syncs with the Exchange field Start only if multiday events
                are enabled in Salesforce. Otherwise, the Salesforce field Start syncs with the Exchange
                field Start.</p>
              <p style="margin-bottom:0;">In Outlook, this field is shown as an icon, with the options to select a
                start time or day. The API label for the Exchange field is Start.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Subject</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">No field label</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">In Outlook, this field is shown as an icon, with a text field to add an event title.
              The API label for the Exchange field is Subject.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e103 ">Time Zone</td>

            <td data-label="Exchange Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e106 ">Not shown</td>

            <td data-label="Customizable Mapping?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e109 ">No</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e112 ">Outlook events don’t show this field. The API label for the Exchange field is
              StartTimeZone.</td>

          </tr>
        </tbody>
      </table>

## Default Event Field Mappings for Google

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d165425e382">Salesforce Field</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d165425e385">Google Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165425e388">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">All-Day Event</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">All Day (isAllday)</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Attendees</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">Guests (attendees)</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">
              <p>The Salesforce Attendees field must be added to the event page layout to see the
                attendees list in Salesforce.</p>
              <p style="margin-bottom:0;">To understand how the attendees field and attendee responses
                sync, see <a href="https://help.salesforce.com/articleView?id=lightning_sync_admin_event_attendee_sync.htm&amp;language=en_US" target="_blank">Event Attendee
                  Sync</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Description</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">Description (description)</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">End</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">No field label</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">In Google Calendar, this field is shown with the options to select an end time or day.
              The API label for the Google field is end.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Location</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">Location (location)</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Assigned To</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">Organizer (organizer)</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Private</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">No field label</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">In Google Calendar, this field is shown with the options to select an end time or day.
              The API label for the Google field is visibility.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Reminder Date/Time</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">No field label</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">In Google Calendar, this field is shown as the options Default visibility, Public, or
              Private. The API label for the Google field is reminders.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Reminder Set</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">No field label</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">In Google Calendar, this option can be set by dismissing the Notification or Email
              options. The API label for the Google field is isReminderSet.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Show Time As</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">No field label</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">In Google Calendar, this field is shown as an icon with the options Busy or Free. The
              API label for the Google field is status.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Start OR Time</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">No field label</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">
              <p>In Google Calendar, this field is shown with the options to select a start time or
                day. The API label for the Google field is start.</p>
              <p style="margin-bottom:0;">The Salesforce field Time syncs with the
                Google field Start only if multiday events are enabled in Salesforce. Otherwise, the
                Salesforce field Start syncs with the Google field Start.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Subject</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">No field label</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">In Google Calendar, this field is a text field with Add title in the field prompt. The
              API label for the Google field is summary.</td>

          </tr>
          <tr class="">
            <td data-label="Salesforce Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e382 ">Time Zone</td>

            <td data-label="Google Field" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d165425e385 ">Time zone (timeZone)</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d165425e388 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Define Lightning Sync for Microsoft® Exchange Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.")
- [Define Lightning Sync for Google Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_gmail_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Google Calendar™ events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process for reps, and determines how their contacts and events sync between the two systems.")
- [Event Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_overview.htm&release=264.0.0&type=5 "If you’re set up for Lightning Sync, learn how we match your Microsoft or Google events with relevant Salesforce events, leads, and contacts. You can also learn what we do when we can’t resolve a match, which events we sync, and how often.")
- [Event Attendee Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_attendee_sync.htm&release=264.0.0&type=5 "If you sync events with Lightning Sync, invited contacts, leads, and other Salesforce users sync to Microsoft® Exchange or Google calendars. Events sync for the organizer and attendees according to the sync direction that Salesforce admins have set for the organizer.")
- [Event Series Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_series_sync.htm&release=264.0.0&type=5 "If you use Lightning Sync, your Salesforce admin can set up your event series to sync between Microsoft calendars and Lightning Experience or the Salesforce mobile app. Admins set up event series sync from your sync configuration in Setup.")