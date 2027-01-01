---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61c960e9b04c9f2d68b86cc92cc13cd706c09a70052eb5e6f8eed0b10c43a8d9
title: Disable Email Tracking for Inbox Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/inbox_setup_read_receipts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.inbox_setup_read_receipts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eacdf8454cd5f8bb8f23e12b28f1978c29dd17a73cf9d4af35dca62bf31ceab3
description: If your company prefers to not track when customers and internal users open email messages that are sent when using the Outlook and Gmail integrations, you can prevent all users from receiving tracking information.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Disable Email Tracking for Inbox Users

If your company prefers to not track when customers and internal users open email messages that are sent when using the Outlook and Gmail integrations, you can prevent all users from receiving tracking information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales</strong> Editions. Available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105792e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105792e75 ">To set up Inbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105792e75 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note An Inbox license isn’t required for tracking emails sent from Lightning Experience.

1. To turn off email tracking for all Outlook and Gmail integrations with Inbox users, from Setup, in the Quick Find box, enter Inbox, and then select **Setup Assistant.**
2. Turn off **External Mail Tracking** or **Internal Email Tracking**, depend on what type of email you want to disable tracking for. You turn off both types of tracking.

To turn off email tracking for only select Outlook and Gmail integration with Inbox users, use the Lightning App Builder. Remove the email tracking components from a custom email application pane and assign that pane to the appropriate user profiles.

#### See Also

- [Use and Filter Email Open Tracking](https://help.salesforce.com/s/articleView?id=sales.emailadmin_tracking_parent.htm&release=264.0.0&type=5 "Keeping an eye on if and when customers open your outgoing emails is the best way to know if the emails are successful. You can turn on tracking for all Salesforce emails, or allow recipients to specify that they don’t want emails from you to be tracked. You can also filter out engagements based on the reader’s email IP address.")
- [Customize the Email Application Pane for Outlook and Gmail](https://help.salesforce.com/s/articleView?id=sales.email_int_setup_custom_pane_parent.htm&release=264.0.0&type=5 "You can tailor the email application pane used in Microsoft® Outlook® and in Gmail™ to better fit how your reps do their work.")