---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 439dfc37b852429cb700a40f7d87073dfe9ae041541f84f66b5caa2c648bfd9d
title: Set Up Email Options for Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_config_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80fc23e4e368ad286821e5d0da717e926484b99f707a1077b0ee73b74cfb90fa
description: Help your sales teams track important Microsoft® Outlook® emails related to Salesforce contacts and leads. And get those contacts and leads to appear directly in Outlook.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Email Options for Salesforce for Outlook (Retiring)

Help your sales teams track important Microsoft® Outlook® emails related to Salesforce contacts and leads. And get those contacts and leads to appear directly in Outlook.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d69190e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69190e92 ">To view configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69190e92 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69190e92 ">To create, edit, or delete configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69190e92 ">Manage Email Client Configurations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69190e92 ">To enable Add Email, Side Panel, and Create Case:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69190e92 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Enable the Salesforce Side Panel

Let your sales reps see Salesforce contacts and leads that are relevant to your reps’ emails and events.

1. From Setup, enter Outlook Configurations in the Quick Find box, then select **Outlook Configurations**.
2. If you're modifying an existing Outlook configuration, click **Edit** next to the one that you want to modify. Otherwise, click **New Outlook Configuration**, and then complete the required fields.
3. Select Side Panel.
4. Save your changes.

Let Side Panel Sales Reps Add Emails, Attachments, Events, and Tasks to Records

The Add Email setting lets them add Outlook emails and their attachments (![Add email button in the side panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_email_icon.png)), events (![Add eventsl button in the side panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_event_icon.png)), and tasks (![Add taskl button in the side panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_task.png)) to their Salesforce records directly from the side panel. You can also let your reps Allow users to select attachments (![Add attachment button in the side panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_attachment.png)), which lets sales reps choose specific attachments to add to Salesforce, instead of automatically including them all.

1. From Setup, enter Outlook Configurations in the Quick Find box, then select **Outlook Configurations**.
2. If you're modifying an existing Outlook configuration, click **Edit** next to the one that you want to modify. Otherwise, click **New Outlook Configuration**, and then complete the required fields.
3. Select Side Panel.
4. Select Add Email.
5. To let reps choose specific attachments to add to Salesforce, select **Allow users to select attachments**.
6. Save your changes.

Let Users Who Aren’t Working in the Side Panel Add Emails and Attachments to Records

For sales reps who don’t have the side panel enabled, the Add Email setting adds the **Add Emails** and **Send and Add** buttons to the Outlook ribbon. The setting also lets your reps add up to 10 emails simultaneously to Salesforce.

1. From Setup, enter Outlook Configurations in the Quick Find box, then select **Outlook Configurations**.
2. If you're modifying an existing Outlook configuration, click **Edit** next to the one that you want to modify. Otherwise, click **New Outlook Configuration**, and then complete the required fields.
3. Deselect Side Panel.
4. Select Add Email.
5. Save your changes.
6. If you don't have My Email to Salesforce enabled, click **Enable** in the popup message to enable it.

Let Users Who Aren’t Working in the Side Panel Create Cases from Outlook

For sales reps who don’t have the side panel enabled, the **Create Cases** setting adds the dropdown list button to Outlook. The setting also lets your reps create Salesforce cases from Outlook emails. If you’ve enabled the side panel for your reps, you can give them access to the Side Panel Publisher. The publisher lets your reps create various kinds of Salesforce records directly from the side panel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Before you can enable the Create Case feature, review and complete the procedures in [Set Up Create Case for Salesforce for Outlook (Retiring) Users](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_create_case_setup.htm&release=264.0.0&type=5 "The Create Case feature in Salesforce for Outlook lets users create cases in Salesforce from emails in Microsoft® Outlook®. As an administrator, you can create Email-to-Case destinations that appear in the dropdown list button Create Cases in Outlook. For each destination, you choose the assignee, which can be either individual users or queues. You can add up to 10 destinations for each Outlook configuration. When users create cases, they can add up to 10 emails simultaneously for each destination."). Then, return to this topic to complete this procedure.

1. From Setup, enter Outlook Configurations in the Quick Find box, then select **Outlook Configurations**.
2. If you're modifying an existing Outlook configuration, click **Edit** next to the one that you want to modify. Otherwise, click **New Outlook Configuration**, and then complete the required fields.
3. Clear the Side Panel option.
4. Select Create Case. Then, choose one of these links.
    - _Recommended:_ **Choose an Existing Create Case Destination**, which lets you choose existing destinations. You can choose up to 10 destinations for each Outlook configuration.
    - **Create a New Create Case Destination**. To create one, save your work first, then create the destination. After that, return to the Outlook Configuration page to complete the Create Case setup requirements.
5. Save your changes.

#### See Also

- [Add Microsoft® Outlook® Emails to Salesforce Records](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_side_panel_adding_email.htm&release=264.0.0&type=5 "Keep track of important Outlook emails related to Salesforce records from the Salesforce Side Panel.")
- [Edit Your Salesforce for Outlook (Retiring) Email Settings](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_personal_config_email.htm&release=264.0.0&type=5 "See whether your administrator lets you add emails to Salesforce from Microsoft® Outlook®, and change your email settings based on your needs.")
- [Create Salesforce for Outlook (Retiring) Configurations](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_create.htm&release=264.0.0&type=5 "Before reps can start using Salesforce for Outlook, you define their experience by creating Outlook configurations. Outlook configurations define Salesforce for Outlook settings for reps, like which features reps have access to, and how reps’ records sync between Outlook and Salesforce. If you want to define unique settings for a subset of your sales team, create multiple Outlook configurations, and assign reps accordingly.")
- [Assign Users to Salesforce for Outlook (Retiring) Configurations](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_assign.htm&release=264.0.0&type=5 "After you define basic information for a Salesforce for Outlook configuration, you select the Salesforce for Outlook users that the configuration’s settings will apply to.")
- [Email Application Publisher Layouts](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_side_panel_set_up_publisher.htm&release=264.0.0&type=5 "Salesforce admins can set up Outlook integration and Gmail integration users to create accounts, cases, leads, opportunities, and custom objects directly from their email applications. Reps create records using actions menus, which you can set up from Salesforce. Your company’s Salesforce edition determines how you set up action menus and whether you can customize them.")