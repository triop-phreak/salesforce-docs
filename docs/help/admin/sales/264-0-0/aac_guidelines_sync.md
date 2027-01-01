---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d5440d6c502bf639eb085193f990a216075c54286fc9bfed3dbcbf9ca7795a2
title: Events and Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_guidelines_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_guidelines_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d232c4c5e11b631f76ddc1222f9517ba1d34e176cc1c1c62d30d223cdc2fff1
description: Discover how Einstein Activity Capture handles your event data after it’s captured.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Events and Einstein Activity Capture

Discover how Einstein Activity Capture handles your event data after it’s captured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

The Einstein Activity Capture configuration settings control which data is captured from your connected account. Salesforce admins manage these settings and can learn about customization options in [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too."). To learn how to use your captured data in Salesforce, read [Automate Your Workflow with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_use_eac.htm&release=264.0.0&type=5 "Einstein Activity Capture reduces manual data entry and provides a complete view of your relationship history. Connect your Microsoft or Google account to Salesforce to capture emails and calendar events and relate them to your sales records automatically. Manage your privacy settings to control how activity data appears to teammates while ensuring customer interactions remain current.").

- **[Guidelines for Using Events with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_event_considerations.htm&release=264.0.0&type=5)**  
    Make sure you that understand how Einstein Activity Capture works with events.
- **[How Events Sync with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_how_it_works.htm&release=264.0.0&type=5)**  
    Learn how Einstein Activity Capture matches your Microsoft or Google events with relevant Salesforce events, leads, and contacts. Also, learn what we do when we can’t resolve a match, which events we sync, and how often.
- **[How Event Attendees Sync with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_attendees.htm&release=264.0.0&type=5)**  
    Contacts, leads, and Salesforce users sync to Microsoft or Google calendars. Events sync according to the organizer’s sync direction.
- **[How Event Series Sync with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_event_series.htm&release=264.0.0&type=5)**  
    If you use Microsoft with Einstein Activity Capture, you can sync event series. There are some considerations to be aware of.
- **[How Events Are Automatically Related to Contacts or Leads](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_auto_relate.htm&release=264.0.0&type=5)**  
    Einstein Activity Capture can automatically relate synced Microsoft or Google events to relevant contacts or leads in Salesforce. Learn how that feature works, and how it interacts with other Salesforce options.
- **[How Private Events Sync with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_private_events.htm&release=264.0.0&type=5)**  
    When a Salesforce admin selects to sync private events in an Einstein Activity Capture configuration, events that reps mark as private can sync between Salesforce and your Microsoft or Google calendar. When a private event syncs, it’s marked as private in both calendar applications. However, some situations aren’t supported for private events, such as attendee sync and automatically relating contacts or leads.
- **[How to Respond to Event Invitations from Your Microsoft or Google Calendar](https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_respond_to_invitations.htm&release=264.0.0&type=5)**  
    To avoid overwriting your attendance status when syncing with Einstein Activity Capture, consider your sync direction before you accept and decline event invitations.
- **[Field Mappings for Event Sync](https://help.salesforce.com/s/articleView?id=sales.aac_sync_event_field_mapping.htm&release=264.0.0&type=5)**  
    When you use Einstein Activity Capture to sync events, fields from your Salesforce events are mapped to fields in the connected Microsoft or Google account. Learn which fields sync and how they’re mapped. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.

#### See Also

- [Automate Your Workflow with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_use_eac.htm&release=264.0.0&type=5 "Einstein Activity Capture reduces manual data entry and provides a complete view of your relationship history. Connect your Microsoft or Google account to Salesforce to capture emails and calendar events and relate them to your sales records automatically. Manage your privacy settings to control how activity data appears to teammates while ensuring customer interactions remain current.")
- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&release=264.0.0&type=5 "Eliminate manual data entry and transform a list of engagements into action. Einstein Activity Capture syncs your Microsoft or Google account with Salesforce, linking email and calendar activities to the relevant contacts, leads, and opportunities. Einstein Activity Capture gives your team and AI agents the critical context needed to make their next move.")