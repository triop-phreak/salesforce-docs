---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a32e653e92e75aab8725efbaff191cccdbae25a6557d482e138010f9d2999ac7
title: Events Automatically Related to Contacts or Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_event_auto_relate.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_auto_relate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84a0ca05b1c91286602f80fc9f166d253807b0f45a0e710400f843f6ac4e15be
description: Lightning Sync can automatically relate Microsoft or Google events to relevant contacts or leads in Salesforce. Learn how that feature works, and how it interacts with other Salesforce options.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Events Automatically Related to Contacts or Leads

Lightning Sync can automatically relate Microsoft or Google events to relevant contacts or leads in Salesforce. Learn how that feature works, and how it interacts with other Salesforce options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

To enable this feature, your Salesforce admin selects the Automatically relate events to Salesforce records option from your sync configuration in Setup.

Events are automatically related only under these conditions.

- When sales reps create their events in Microsoft or Google calendars.
- When the attendee’s email address matches an email address found on a contact or lead in Salesforce.
- The first time the event syncs from your Microsoft or Google calendars to Salesforce. After the first time the event syncs to Salesforce, subsequent matching contacts or leads invited to the event aren’t automatically related. Likewise, when a user removes an attendee from an event, the attendee’s name is removed from the Attendees field, but the matching related records aren’t automatically removed from the event. But you can remove or replace the related record manually.
- If Salesforce [sharing rules](https://help.salesforce.com/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US) permit the event organizer to see the matching contacts or leads in Salesforce. (Or in record-level access terms, only View access to the matching records is needed.)

For events with an organizer and more than one attendee, you can’t always predict which specific attendee or attendees “wins” as the related record or records. Which records are related depend on these two factors.

- Whether your admin has turned on [shared activities](https://help.salesforce.com/articleView?id=activities_enable_shared_activities.htm&language=en_US) (the Allow Users to Relate Multiple Contacts to Tasks and Events option on the Activity Settings page in Setup)
- The kinds of records (users, contacts, or leads) you have in Salesforce that include email addresses that match the attendees’ email addresses.

## Matching Attendees with Records when Shared Activities Is Off

When shared activities is off, Lightning Sync can relate only one Salesforce contact or lead to your event.

- For events with an organizer and only one attendee, Lightning Sync searches for a contact or lead that matches that single attendee and relates it to the event.
- For events with more attendees, Lightning Sync evaluates attendees for matches in a random order. Because only one related record is supported, the record that “wins” is dependent on the random order attendees are evaluated and the matching contact or lead you have in Salesforce.

Sometimes Lightning Sync finds multiple Salesforce records that match a single attendee’s email address. In that case, here’s how records are related when shared activities is off.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24599e146">If the attendee’s email address matches these Salesforce records</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24599e149">...Salesforce adds this record to the Attendee field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24599e152">… and Lightning Sync automatically relates this record to the event.</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If the attendee’s email address matches these Salesforce records" class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e146 ">A contact and a lead</td>

            <td data-label="...Salesforce adds this record to the Attendee field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e149 ">The contact</td>

            <td data-label="… and Lightning Sync automatically relates this record to the event." class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e152 ">The contact</td>

          </tr>
          <tr class="">
            <td data-label="If the attendee’s email address matches these Salesforce records" class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e146 ">
              <p>A Salesforce user and either or both: </p>
              <ul>
                <li>A contact</li>
                <li>A lead</li>
              </ul>
            </td>

            <td data-label="...Salesforce adds this record to the Attendee field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e149 ">The Salesforce user</td>

            <td data-label="… and Lightning Sync automatically relates this record to the event." class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e152 ">The contact. If no matching contact is found, the lead.</td>

          </tr>
        </tbody>
      </table>

## Matching Attendees with Records when Shared Activities Is On

When shared activities is on, Lightning Sync can relate up to 50 matching contacts or one matching lead to your event.

- For events with an organizer and only one attendee, Lightning Sync searches for a contact or lead that matches that single attendee and relates it to the event.
- For events with more attendees, Lightning Sync first searches all attendees for matching Salesforce contacts and relates the first 50 that are located. If no matching contacts are found, Lightning Sync searches all attendees for a matching Salesforce lead and relates the first one that’s located.

Sometimes Lightning Sync finds multiple Salesforce records that match a single attendee’s email address. In that case, here’s how records are related when shared activities is on.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24599e226"> If the attendee’s email address matches these Salesforce records</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24599e229">...Salesforce adds this record to the Attendee field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24599e232">… and Lightning Sync automatically relates this record to the event.</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If the attendee’s email address matches these Salesforce records" class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e226 ">A contact and a lead</td>

            <td data-label="...Salesforce adds this record to the Attendee field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e229 ">The contact</td>

            <td data-label="… and Lightning Sync automatically relates this record to the event." class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e232 ">The contact</td>

          </tr>
          <tr class="">
            <td data-label="If the attendee’s email address matches these Salesforce records" class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e226 ">
              <p>A Salesforce user and either or both: </p>
              <ul>
                <li>A contact</li>
                <li>A lead</li>
              </ul>
            </td>

            <td data-label="...Salesforce adds this record to the Attendee field" class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e229 ">The Salesforce user</td>

            <td data-label="… and Lightning Sync automatically relates this record to the event." class="slds-cell-wrap" style="vertical-align:top;" headers="d24599e232 ">If a contact or lead has the same email address as a Salesforce user, and that
              user has already been added to the Attendees field, Lightning Sync doesn’t relate
              the matching contact or lead to the event. Instead, Lightning Sync evaluates the
              rest of the event attendees, looking for up to 50 matching contacts, and relate
              them. If no contacts are found, Lightning Sync evaluates the rest of the event
              attendees, looking for one matching lead, and relates it.</td>

          </tr>
        </tbody>
      </table>

## What to Expect When No Matching Contact or Lead Is Found

If no contacts or leads match your event attendee’s email address, synced events are added to the Unresolved Items list in your Personal Settings in Salesforce. From there, you can choose which Salesforce contacts or leads to relate. Or you can remove the event from the list and opt not to relate a record.

#### See Also

- [Considerations for Syncing Events](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_considerations_events_general.htm&release=264.0.0&type=5 "Familiarize yourself with these considerations for syncing events with Lightning Sync.")
- [Resolve Your Synced Events](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_unresolved_events.htm&release=264.0.0&type=5 "When non-recurring events sync from your email app with Einstein Activity Capture, Lightning Sync, or Salesforce for Outlook, they appear in your Salesforce calendar and on the My Unresolved Items page. Use this page to either assign events to related Salesforce records or confirm that you want to leave them unassigned.")
- [Define Lightning Sync for Microsoft® Exchange Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.")
- [Enable Shared Activities](https://help.salesforce.com/s/articleView?id=sales.activities_enable_shared_activities.htm&release=264.0.0&type=5 "With shared activities, users can relate up to 50 contacts (but only 1 lead) to an event or a task.")