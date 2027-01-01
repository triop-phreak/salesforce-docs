---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5148bd76e704e8d9a9fa4e1ebd376c583752b0d90fd670216db8cc8a3833a03e
title: Guidelines for Logging Events from Outlook and Gmail to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_int_user_view_work_log_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_int_user_view_work_log_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c628a6a629a75306a17abf74daec4f247de9f5ad24cacb424353814b9bea3ce5
description: Log your calendar events from Outlook or Google Calendar to Salesforce contacts, leads, and other records.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Logging Events from Outlook and Gmail to Salesforce

Log your calendar events from Outlook or Google Calendar to Salesforce contacts, leads, and other records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud, Service Cloud, and Lightning Platform in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Log Event option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/email_integrations/email_int_log_event.png)

The integration shows up to 15 matching records in the side panel. Depending on your system configuration, you can log an event to up to 50 contacts or 1 lead, even if the list only shows 15 matches. If you’re able to log an event to only one contact, ask your Salesforce admin about enabling Shared Activities. You can also log the event to one other record, such as an account or opportunity.

Keep these other considerations in mind when logging events.

- For events you’re creating, save the event first, and then log it to Salesforce.
- You can log only nonrecurring, public events.
- The matching contacts are automatically selected when you click Log Event. You can unselect all contacts or individual contacts before logging the event.
- Users with a matching email address on the event are included in the related records list. However, you can’t log events to user records from the integration.
- The event is logged to the selected records, and an event record is created in Salesforce. Attendees who are also Salesforce records (such as Contacts) are included as attendees in the event record. The event attendees’ RSVP statuses and the event attachments aren’t included or logged.
- All attendees see the same invite on their Salesforce calendar.
- If the title changes after the event is logged, the information in the event record in Salesforce doesn’t update automatically. Either edit the event record in Salesforce to reflect the change or log the event again.
- If the list of matching records shows the maximum 15 records, you can still search for other records to log the event to. The list still shows only 15 records. However, any record that was selected before you searched is included when you log the event.

## Syncing Events with Einstein Activity Capture

If you’re part of an Einstein Activity Capture configuration that’s set to sync events, you don’t have the option to manually log the event. However, you can update the automatically created relationships between the event and Salesforce records from Outlook and Gmail.

![Edit a related record's association](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/email_integrations/email_integration_edit_related_record.png)

Your Activity Sharing settings determine whether events are shared with other users or kept private. You can update your default sharing setting in your personal settings in Salesforce. Ask your Salesforce admin for more information about your Einstein Activity Capture configuration.

#### See Also

- [Control How Your Captured Emails Are Shared](https://help.salesforce.com/s/articleView?id=sales.aac_share_with_everyone.htm&release=264.0.0&type=5 "Choose how to share email data that Einstein Activity Capture adds to the activity timeline of related Salesforce records. Share with all users, Chatter groups, or no one.")
- [Preparing to Sync Events with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_prepare.htm&release=264.0.0&type=5 "If your Salesforce admin configured Einstein Activity Capture to sync events, review our suggestions for making sure it works the way you want.")
- [Considerations for Outlook Shared Folders in Outlook Integration](https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_user_shared_mailbox.htm&release=264.0.0&type=5 "Sales reps can log emails and events to Salesforce from Outlook shared folders. For example, someone delegates access to their inbox or calendar to a teammate, or a group uses a shared email address such as info@company.com. Review the considerations about how the Outlook integration features work in shared folders.")