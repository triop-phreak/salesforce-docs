---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc5ce43a3c0fbaf2e6c5003eff9d7af4693f881bcd271f892d48179da04210da
title: Access Migrated Configurations and Add Einstein Activity Capture Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_move_steps_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_steps_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5de63c458bb5f6edb26771f4643f1ab07e1fbee069e978f1bdb96b8e8ea0a109
description: Now that your settings are moved, get familiar with the productivity-boosting features available to your users through Einstein Activity Capture and decide what you want to set up. Or you can adjust your previous sync settings.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Access Migrated Configurations and Add Einstein Activity Capture Features

Now that your settings are moved, get familiar with the productivity-boosting features available to your users through Einstein Activity Capture and decide what you want to set up. Or you can adjust your previous sync settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94525e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94525e38 ">To access the Lightning Sync migration tool:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94525e38 ">
              <p>Manage Users</p>
              <p>AND</p>
              <p>Manage Lightning Sync</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

After your Lightning Sync settings are moved, you can access and update your migrated configurations from Einstein Activity Capture settings in Setup. To see certain features, your users must have the Einstein Activity Capture permission.

- Users can access features that were available with Lightning Sync without the Einstein Activity Capture permission. Users see those features as soon as you update and save configurations.
- To access Einstein Activity Capture features that weren’t available in Lightning Sync, such as Einstein Email Insights, users must have the Einstein Activity Capture permission.

Get to Einstein Activity Capture settings by following the link from the Lightning Sync page in Setup. Or, from Setup, in the Quick Find box, enter Einstein Activity Capture, and then select **Settings**.

From the Settings page, click the Configurations tab. Your former Lightning Sync configurations, which are now Einstein Activity Capture configurations, are listed there. Open the configurations that you want to update. Then update settings or features. Here’s a list of options.

1. Update any contact or event sync settings that you were using with Lightning Sync. These changes roll out to users as soon as you save the configuration. If the change affects your users’ workflow, we recommend that you notify users before you save the configuration. For example, if event sync was turned off during migration because [a Lightning Sync setting wasn’t supported](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_steps_check.htm&type=5&language=en_US), you can notify users to prepare their calendars, and then turn on sync for all events.
    1. Open the configuration that you want to update.
    2. Enable the Events option.
    3. Select a sync direction for events. You can use the same sync direction that you used with Lightning Sync, or select a new one.
    4. On the Advanced Sync Settings tab, consider setting Filter by End Date to TODAY. Doing so prevents all of users’ Outlook events from the past 180 days from syncing to Salesforce. If you had any other event filters and sync settings on your Lightning Sync configuration, those items are already enabled on the migrated configuration. Adjust as-needed.
    5. Save the configuration.
2. Automatically show emails on the activity timeline of relevant Salesforce contacts, leads, accounts, contracts, opportunities, and quotes. The Einstein Activity Capture permission is required to roll out this change to users.
    1. Open the configuration that you want to update.
    2. Enable the Email option.
    3. Save the configuration.
3. Show relevant [Einstein Email Insights](https://help.salesforce.com/articleView?id=sales.einstein_sales_setup_enable_email_insights.htm&type=5&language=en_US) in the activity timeline and on email detail pages in Salesforce. The Einstein Activity Capture permission is required to roll out this change to users.
4. [Exclude users from adding emails or events](https://help.salesforce.com/articleView?id=sales.aac_add_excluded_addresses_for_org.htm&type=5&language=en_US) from specific users or companies to Salesforce. The Einstein Activity Capture permission is required to roll out this change to users.
5. Set default [activity sharing](https://help.salesforce.com/articleView?id=sales.aac_set_default_activity_sharing.htm&type=5&language=en_US). This Einstein Activity Capture permission is required to roll out this change to users.

When you’re ready, finish your migration by assigning Einstein Activity Capture permissions to any users who still don’t have it.