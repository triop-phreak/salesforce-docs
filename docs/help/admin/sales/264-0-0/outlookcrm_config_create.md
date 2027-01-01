---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 105b89fbbaa448a530d3a497e394b49d0a3935d395b72f59fefe756e89c63312
title: Create Salesforce for Outlook (Retiring) Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_config_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61d97cc95a96573e94e4b92d59a8d3c11f72e17ea7a8f83f1a1c0e1889205cf6
description: Before reps can start using Salesforce for Outlook, you define their experience by creating Outlook configurations. Outlook configurations define Salesforce for Outlook settings for reps, like which features reps have access to, and how reps’ records sync between Outlook and Salesforce. If you want to define unique settings for a subset of your sales team, create multiple Outlook configurations, and assign reps accordingly.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create Salesforce for Outlook (Retiring) Configurations

Before reps can start using Salesforce for Outlook, you define their experience by creating Outlook configurations. Outlook configurations define Salesforce for Outlook settings for reps, like which features reps have access to, and how reps’ records sync between Outlook and Salesforce. If you want to define unique settings for a subset of your sales team, create multiple Outlook configurations, and assign reps accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d103865e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103865e92 ">To view configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103865e92 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103865e92 ">To create, edit, or delete configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103865e92 ">Manage Email Client Configurations</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

When first time Salesforce for Outlook users log into Salesforce from the Salesforce for Outlook setup wizard, these settings take effect immediately. Any changes you make to active Outlook configurations take effect the next time sales reps open Outlook.

1. From Setup, enter Outlook Configurations in the Quick Find box, then select **Outlook Configurations**.
2. Click **New Outlook Configuration**.
3. Enter a name and description of the configuration.
4. Select Active to activate the configuration.
5. Select Notify of product updates so that sales reps can see when upgrades for Salesforce for Outlook are available to download.
6. Depending on the experience you want your reps to have, define some or all these settings.
    
    - [Assign users and profiles](https://help.salesforce.com/apex/HTViewHelpDoc?id=outlookcrm_config_assign.htm&language=en_US)
    - [Email-related options for the Salesforce Side Panel, as well as add email and create cases](https://help.salesforce.com/HTViewHelpDoc?id=outlookcrm_config_email.htm&language=en_US)
    - [Sync direction](https://help.salesforce.com/apex/HTViewHelpDoc?id=outlookcrm_config_sync_direction.htm&language=en_US)
    - [Conflict behavior](https://help.salesforce.com/apex/HTViewHelpDoc?id=outlookcrm_config_conflict.htm&language=en_US)
    - [Field mappings](https://help.salesforce.com/HTViewHelpDoc?id=outlookcrm_config_map_fields.htm&language=en_US)
    - [Matching criteria](https://help.salesforce.com/apex/HTViewHelpDoc?id=outlookcrm_config_matching_criteria.htm&language=en_US)
    - [Modification permissions](https://help.salesforce.com/HTViewHelpDoc?id=outlookcrm_config_editable.htm&language=en_US)
    - [Advanced settings](https://help.salesforce.com/apex/HTViewHelpDoc?id=outlookcrm_config_advanced_settings.htm&language=en_US)
7. Click **Save**.
8. [Define data sets](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_def_data_sets.htm&release=264.0.0&type=5 "Datasets consist of filters that limit what records sync. Each configuration must have a dataset in order for users to sync with Outlook.").

- **[Assign Users to Salesforce for Outlook (Retiring) Configurations](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_assign.htm&release=264.0.0&type=5)**  
    After you define basic information for a Salesforce for Outlook configuration, you select the Salesforce for Outlook users that the configuration’s settings will apply to.
- **[Define Data Settings for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_data_settings.htm&release=264.0.0&type=5)**  
    Data settings control the sync behavior and email functionality of Salesforce for Outlook. You can define these settings using the Data Settings fields in a Salesforce for Outlook configuration.
- **[Set Up Email Options for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_email.htm&release=264.0.0&type=5)**  
    Help your sales teams track important Microsoft® Outlook® emails related to Salesforce contacts and leads. And get those contacts and leads to appear directly in Outlook.
- **[Learn How Enabling Recurring Events Affects Salesforce for Outlook (Retiring) Users](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_recurring_events_other_settings.htm&release=264.0.0&type=5)**  
    Your Salesforce and API users can expect the following changes after you enable the Salesforce for Outlook Recurring Events feature.
- **[Set Up Create Case for Salesforce for Outlook (Retiring) Users](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_create_case_setup.htm&release=264.0.0&type=5)**  
    The Create Case feature in Salesforce for Outlook lets users create cases in Salesforce from emails in Microsoft® Outlook®. As an administrator, you can create Email-to-Case destinations that appear in the dropdown list button **Create Cases** in Outlook. For each destination, you choose the assignee, which can be either individual users or queues. You can add up to 10 destinations for each Outlook configuration. When users create cases, they can add up to 10 emails simultaneously for each destination.
- **[Define Sync Directions for Your Salesforce for Outlook (Retiring) Users](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_sync_direction.htm&release=264.0.0&type=5)**  
    Set sync directions for sales reps who sync contacts, events, and tasks between Microsoft® Outlook® and Salesforce.
- **[Define Conflict Behavior for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_conflict.htm&release=264.0.0&type=5)**  
    Conflict behavior settings determine what happens when Salesforce for Outlook encounters a conflict when syncing data both ways. A conflict occurs when the same record is updated in both Salesforce and Outlook or when a record is updated on one side and deleted on the other.
- **[Customize the Fields That Sync Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_map_fields.htm&release=264.0.0&type=5)**  
    Customize fields in the records that your sales reps sync using Salesforce for Outlook. Also add custom Outlook or Salesforce fields you want your reps to sync.
- **[Define Matching Criteria for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_matching_criteria.htm&release=264.0.0&type=5)**  
    Define how Salesforce for Outlook handles multiple matching Salesforce contacts when a contact first syncs from Outlook.
- **[Let Users Modify Salesforce for Outlook (Retiring) Settings](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_editable.htm&release=264.0.0&type=5)**  
    Let users modify their own Salesforce for Outlook settings by editing users’ Outlook configurations in Setup. After you do, users can modify their settings from their Personal Settings in Salesforce.
- **[Assign Users’ Sync Folders in Microsoft® Outlook®](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_sync_folder.htm&release=264.0.0&type=5)**  
    You can assign your Salesforce for Outlook users’ contact, event, and task sync folders in Outlook to simplify their setup process and keep sync folders consistent across your company. You can specify Outlook sync folders from Salesforce Outlook configurations.
- **[Define Advanced Settings for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_advanced_settings.htm&release=264.0.0&type=5)**  
    Use advanced settings in a Salesforce for Outlook configuration to customize the default behavior of Salesforce for Outlook, such as setting the maximum size of the sync log.
- **[Salesforce for Outlook (Retiring) Default Configurations](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_default.htm&release=264.0.0&type=5)**  
    Learn about sync settings that come with Salesforce for Outlook if you don’t add them to custom Outlook configurations.

#### See Also

- [Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_about.htm&release=264.0.0&type=5 "Sync contacts, events, and tasks between your desktop-based version of Outlook and Salesforce. Select an email in Outlook to see related Salesforce records, like leads, contacts, tasks, and opportunities. And relate that email to the Salesforce records of your choice.")
- [Salesforce for Outlook (Retiring) Default Configurations](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_default.htm&release=264.0.0&type=5 "Learn about sync settings that come with Salesforce for Outlook if you don’t add them to custom Outlook configurations.")