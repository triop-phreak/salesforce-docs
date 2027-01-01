---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5ea9e7d7fc1d5aae28b740bfd1b01cbfbd4b6201a83f461ef8121ac455ac742
title: Define Lightning Sync for Microsoft® Exchange Settings for Reps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dafaababbd11b47296a70452c4f0620657bee1a087e358511b3cd8df96bebefd
description: After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Define Lightning Sync for Microsoft® Exchange Settings for Reps

After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156677e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156677e81 ">To access Lightning Sync setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156677e81 ">
              <p>Manage Users</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Lightning Sync</p>
            </td>

          </tr>
        </tbody>
      </table>

Before admins roll out Lightning Sync to reps, admins can familiarize themselves with our [Lightning Sync Considerations](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_considerations.htm&type=5&language=en_US). There’s potential for Lightning Sync to overwrite data or sync data between Salesforce orgs unless admins are considerate about how they roll out the product.

Defining sync settings lets admins define how their reps sync. Admins can decide:

- Which reps sync
- Whether contacts, events, or both items sync
- Which direction items sync
- To create filters to limit certain contacts or events from syncing
- Whether reps' private events sync
- Whether reps’ event series sync (Lightning Experience, Salesforce app)
- Whether all events sync, or only events that users log to Salesforce records using the Outlook integration
- Whether syncing events that reps delete in one system are automatically removed from the other system
- Whether important events are automatically related to the appropriate Salesforce contacts or lead

1. From Setup, enter Sync in the Quick Find box, then select **Outlook Integration and Sync**.
2. Click **Let users sync contacts, events, or both between Microsoft Exchange and Salesforce** to see more setup steps.
3. From the Set Sync Settings and Check Status section, click **New Config**.
4. Click **New Lightning Sync Configuration**.
    
    ![New Lightning Sync configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/exchange_sync_admin_exchange_configs_1.png)
5. Enter the name of the configuration. For example, if you’re creating a configuration for users in a particular region, enter a unique name for it, and then select Active.
    
    ![Basic information about Your Exchange Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/exchange_sync_admin_exchange_configs_basic.png)
6. Assign users and profiles to this configuration.
    
    ![Assign Users to Your Exchange Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/exchange_sync_admin_exchange_configs_assign_users.png)
7. Indicate the sync direction for your users’ contacts or person accounts.
8. To change field mappings between Salesforce and Exchange contacts, click **Edit Field Mappings**.
9. Indicate the sync direction for your users’ events.
10. Indicate whether you want all Exchange events to sync to Salesforce, or only the events that your users select.
    
    - If you select All events, all of the events on a user’s default Outlook calendar syncs with Salesforce.
    - If you select Events users select, events users log to Salesforce from the Outlook integration start syncing from Microsoft Exchange to Salesforce. To finish setting up that option, you’re required to enable the Outlook integration, and your users are required to complete the integration setup in Outlook. To learn more about how this setting works, see [Use the Outlook or Gmail Integration to Select Which Events Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_select.htm&type=5&language=en_US).
    
    ![Indicate sync settings for events](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/exchange_sync_admin_exchange_configs_events_sync_direction.png)
11. To change field mappings between Salesforce and Exchange events, click **Edit Field Mappings**.
12. Click **Save**.
13. Set filters to specify the contacts users can sync from Salesforce to Exchange. You are required to set filters based on your users’ record ownership. Choose whether you want to:
    
    - Limit contacts that users sync to only what users own, choose **Selected Contacts**, and then select **User’s Records**. Make sure that you select both of these settings together, or no contacts sync for users in this configuration.
    - Let users sync all contacts they can see in Salesforce, choose **All Contacts**.
    
    ![Set Contact Filters on Record Ownership](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/exchange_sync_admin_exchange_configs_contact_filters.png)
    
    If you wish, set more sync filters. For example, to prevent contacts from outside your users’ territories from syncing, create sync filters for specific fields on users’ contact records. Contact filters don’t apply to contacts syncing from Exchange to Salesforce.
    
    ![Set filters for contacts syncing from Salesforce to Exchange](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/exchange_sync_admin_exchange_configs_contact_field_filters.png)
14. Specify the specific events users can sync from Exchange to Salesforce. Enter a filter in the Greater or equal to field. Doing so limits the events users can sync to these time frames.
    
    - TODAY—Syncs events that end on or after today. The start time is 12:00 a.m. [Learn more](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_considerations_events.htm&release=264.0.0&type=5 "Before Salesforce admins set up Lightning Sync, they can familiarize themselves with these considerations for syncing events from Google or Microsoft® to Salesforce only. That way, their rollout generates no surprises.") about why this selection is recommended in certain scenarios.
    - LAST MONTH—Syncs events that ended on or after the first day of last month.
    - LAST N DAYS—Syncs events that ended on or after a specified number of days ago, such as LAST 30 DAYS. You can sync events that ended up to 180 days ago.
15. Select Sync private events to sync events your users have marked private either in Salesforce or their calendars.
16. Select Delete synced events to let reps delete Exchange events and Salesforce events in one action.
17. Select Automatically relate Exchange events to Salesforce records to let Lightning Sync review reps’ calendars and intelligently relate important events to the appropriate Salesforce contacts or leads automatically.
18. Select Sync event series to let reps sync repeating events (Lightning Experience, Salesforce mobile app). Event series created in Salesforce Classic (also known as recurring events) don’t sync with Microsoft Outlook.
19. Click **Save**.

Syncing has begun for users in this Lightning Sync configuration.

#### See Also

- [Contact Sync Filters](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_filters.htm&release=264.0.0&type=5 "Lightning Sync contact sync filters let Salesforce admins limit which Salesforce contacts sync to users’ Microsoft or Google applications. Learn about how sync filters work differently, depending on how they’re set.")
- [How Salesforce Manages Sync Conflicts Between Products](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_sfo_sync_conflict.htm&release=264.0.0&type=5 "Learn how Salesforce manages conflicts when users are assigned to configurations for multiple products such as Einstein Activity Capture, Lightning Sync, and Salesforce for Outlook.")
- [Lightning Sync Considerations for Companies With Multiple Salesforce Organizations](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_config_avoid_sync.htm&release=264.0.0&type=5 "If your company uses multiple Salesforce organizations, review these considerations to avoid sync issues and unsupported configurations.")