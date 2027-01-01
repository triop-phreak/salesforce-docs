---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 871d2a823738fe62f7ac33631c5c34f139fb6a0d94fd15ea0f0286f90c9fe248
title: Considerations for Running Outlook Integration and Salesforce for Outlook (Retiring) Simultaneously
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sfo_n_ec_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_n_ec_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d79f900f8a99371d8e72760d4f01734994f29719b17e6827263562b112e449ec
description: While you can enable both the Outlook integration and the Salesforce for Outlook Side Panel in the same organization, users can’t run both Microsoft® integration features at the same time.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Running Outlook Integration and Salesforce for Outlook (Retiring) Simultaneously

While you can enable both the Outlook integration and the Salesforce for Outlook Side Panel in the same organization, users can’t run both Microsoft® integration features at the same time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Outlook integration is available in Salesforce Classic and Lightning Experience in:
              <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, and <strong>Developer</strong> editions.
            </p>
            <p>Salesforce for Outlook is available in
              Salesforce Classic.</p>
            <p>Salesforce for Outlook is available in Lightning Experience (if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your
                org</a>).</p>
            <p style="margin-bottom:0;">Salesforce for Outlook is available in <strong>Personal</strong>, <strong>Contact
                Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> editions.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

To prevent your users from juggling multiple email integration features, Salesforce automatically disconnects the Salesforce for Outlook side panel when users connect using Outlook integration. Folks who use Outlook integration can still download, install, and sync with Salesforce for Outlook, but only the Outlook integration panel can run in Outlook.

#### See Also

- [Learn about the Support Differences Between Salesforce for Outlook (Retiring) and the Next-Generation Products](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_compare_support.htm&release=264.0.0&type=5 "To prepare for your move from Salesforce for Outlook, review the Outlook integration and Einstein Activity Capture systems requirements and supported Salesforce licenses and editions.")
- [Learn about the Feature Differences Between Salesforce for Outlook (Retiring) and the Next-Generation Products](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_compare_features.htm&release=264.0.0&type=5 "To help you decide whether the Outlook integration and Einstein Activity Capture are right for you, review how each compares to Salesforce for Outlook. Salesforce for Outlook is scheduled for full retirement in June 2024.")
- [How Salesforce Manages Sync Conflicts Between Products](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_sfo_sync_conflict.htm&release=264.0.0&type=5 "Learn how Salesforce manages conflicts when users are assigned to configurations for multiple products such as Einstein Activity Capture, Lightning Sync, and Salesforce for Outlook.")
- [Explore Email and Calendar Integration Products](https://help.salesforce.com/s/articleView?id=sales.sfo_vs_email_connect.htm&release=264.0.0&type=5 "Salesforce provides several tools that integrate with Microsoft or Google email and calendar applications. If you’re using Salesforce for Outlook (Retiring) or Lightning Sync, prepare for the move to a replacement product.")