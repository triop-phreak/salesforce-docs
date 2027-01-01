---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7fb6dd3388fca70dab0dc2f3d0b45bb4de94bc39285181d1bb77c93d985415f
title: Create Cases from the Outlook Ribbon with Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_create_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_create_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 114faa47b1de819bc6b819673bf0241ec246f600b50998bcb4142e6792ab2596
description: If you track cases in Salesforce, you can create ones from your Microsoft® Outlook® emails. Your administrator needs to first create Email-to-Case destinations that appear in the dropdown list button Create Cases in Outlook. For each destination, you can choose the assignee, which can be either individual users or queues. When you create cases, you can add up to ten emails simultaneously for each destination.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create Cases from the Outlook Ribbon with Salesforce for Outlook (Retiring)

If you track cases in Salesforce, you can create ones from your Microsoft® Outlook® emails. Your administrator needs to first create Email-to-Case destinations that appear in the dropdown list button **Create Cases** in Outlook. For each destination, you can choose the assignee, which can be either individual users or queues. When you create cases, you can add up to ten emails simultaneously for each destination.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d78262e96">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78262e96 ">To include email attachments when you create cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78262e96 ">
              <p>Always save email attachments in your Email to Salesforce
                settings</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Add Email in your Salesforce for Outlook
                Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

If you don’t see the **Create Cases** dropdown list button in Microsoft® Outlook®, contact your administrator, who can enable this feature.

![Create Cases Drop-Down Menu Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_create_case_button.png)

1. In Outlook, select up to 10 sent or received emails and click **Create Cases**.
2. Select a destination from the dropdown list. Salesforce for Outlook adds the emails you selected as a case in Salesforce.

#### See Also

- [Create Records Directly from the Salesforce Side Panel in Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_create_records.htm&release=264.0.0&type=5 "Before the Salesforce for Outlook side panel action menu was retired in Summer ’21, reps could create different kinds of records directly from the side panel in Microsoft® Outlook®. To continue creating records from Outlook, migrate to the Outlook integration.")
- [Edit Your Salesforce for Outlook (Retiring) Email Settings](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_personal_config_email.htm&release=264.0.0&type=5 "See whether your administrator lets you add emails to Salesforce from Microsoft® Outlook®, and change your email settings based on your needs.")
- [Access Salesforce for Outlook Settings and Tools (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_system_tray.htm&release=264.0.0&type=5 "Access Salesforce for Outlook settings and tools through the system tray application.")