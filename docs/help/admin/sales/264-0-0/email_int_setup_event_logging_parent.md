---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c751885a8d3cc2de2289d3685fc7f5f56876c87fa2e55a0da67fe9568b3af95c
title: Set Up Event Logging from Outlook and Gmail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_int_setup_event_logging_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_int_setup_event_logging_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 469c3d4004402dd3d7eb0c1abab4b7dae610c35e04180a9904dcdf4240b9654b
description: As part of the Outlook and Gmail integrations, sales reps can log events from their Outlook and Gmail account to Salesforce records. To get the most accurate picture of the events that sales reps are hosting, turn on Salesforce options that also apply to logging events from Outlook and Gmail.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Event Logging from Outlook and Gmail

As part of the Outlook and Gmail integrations, sales reps can log events from their Outlook and Gmail account to Salesforce records. To get the most accurate picture of the events that sales reps are hosting, turn on Salesforce options that also apply to logging events from Outlook and Gmail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available with Sales Cloud, Service Cloud, and Lightning Platform in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d67791e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67791e84 ">Set up event logging and field access: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67791e84 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission
                Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Events that reps create with the New Event action on records, such as account and contacts, also logs events to the related records. Logging events from Outlook and Gmail keeps teammates up to date about email communications that reps aren’t composing from the Salesforce record.

## Allow Reps to Log Events to Multiple Contacts

To gain better insight into your opportunities, and for more accurate reporting on engagements with contacts, enable Shared Activities. With Shared Activities, sales reps can select up to 50 contacts or 1 lead when logging an event from their Outlook or Google calendar.

To enable shared activities, see [Enable Shared Activities](https://help.salesforce.com/s/articleView?id=sales.activities_enable_shared_activities.htm&type=5&language=en_US).

## Include Attendees In Logged Events

To include attendees from an event invitation on the Salesforce event record, make sure that the Attendees field is available on the page layouts for the Event object. Then, when sales reps manually log an event, all attendees on the event with matching Salesforce records are included as attendees on the event record. All attendees see the same invite on their Salesforce calendar. The attendee RSVP status isn’t included.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note In Salesforce Classic, attendees are captured in the Hasn’t Responded field, which is available by default.

Manually logged events are treated as a snapshot in time. Any changes to the event in Outlook or Gmail aren’t automatically updated in Salesforce. If an event sync solution is enabled, logged events can update and you can see differences in how event details, such as attendees and RSVP status, are synchronized. For examples, see [Considerations for Syncing Events](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_overview.htm&language=en_US&type=5).

## Identify the Type of Logged Event

Use the Type field on the Event object to provide sales reps a selection list to identify the type of event logged from the Outlook or Gmail integration. If the field is visible, reps can select the event type to classify the event they’re logging. Customize the Type field’s picklist values to reflect the types of communications in your business.

1. From the Object Manager in Setup, find the Event object.
2. In Field & Relationships, select **Type**.
3. In Field Information, select **Edit**, set **Field Usage** to Active, and set any other field information required for your configuration.
4. Save the settings.
5. In the Field Information, select **Set Field-Level Security**. Make the field visible to the users and profiles who log events from the integration.
6. Save the settings.
7. In Event Type Picklist Values, add, reorder, or replace the values you want to include as event type selections.
8. Save the picklist values.

As long as the Type field for the Event object is visible, sales reps see the field in the integration when logging events. However, if you make the field required on a page layout, it isn’t required when logging events from the integration. The integration doesn’t distinguish between user profiles and the page layouts they’re assigned for the field.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip The Event object’s Type picklist is different than other picklists, which makes it unique when including it in reports. To include the Type field in reports, create a workflow to copy the values from the field to a new custom field on the Event object. You can then add the custom field to your report.

#### See Also

- [Event Fields in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.event_fields_lex.htm&release=264.0.0&type=5 "These standard fields for tracking and recording event details are available in Lightning Experience.")
- [Create Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&type=5&language=en_US)
- [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)
- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)
- [_Knowledge Article:_ Reporting on the Type field for Activities or Events](https://help.salesforce.com/articleView?id=000321532&type=1&mode=1&language=en_US)