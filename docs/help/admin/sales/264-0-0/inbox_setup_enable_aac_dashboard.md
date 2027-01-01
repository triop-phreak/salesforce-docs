---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7007f92e66687bb6b9bca661e3db438595b8cdb4d3e2da55de2eb9d8e6ce44e8
title: Give Inbox Users Access to the Activities Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/inbox_setup_enable_aac_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.inbox_setup_enable_aac_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b03fe20b90e5c70e567f4ab58c81178354c0339240bc3e055762837b2cce7cb
description: The Activities dashboard provides a summary of sales activities, including the ones added with Einstein Activity Capture. When you use Einstein Activity Capture along with Inbox, access to the Activities dashboard is available through the Einstein Analytics for Sales Cloud permission set. You can assign the permission set to up to five users. All other Inbox users have read-only access to the Activities dashboard.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Give Inbox Users Access to the Activities Dashboard

The Activities dashboard provides a summary of sales activities, including the ones added with Einstein Activity Capture. When you use Einstein Activity Capture along with Inbox, access to the Activities dashboard is available through the Einstein Analytics for Sales Cloud permission set. You can assign the permission set to up to five users. All other Inbox users have read-only access to the Activities dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in: <strong>Professional</strong> (when API access is purchased), <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Inbox, which is available in <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d141386e123">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141386e123 ">To give users access to activity reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141386e123 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Starting in Summer ’25, Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard aren’t available unless previously set up. Additionally, data from these reporting tools that appear in other features, including Pipeline Inspection and Einstein Conversation Insights isn’t available unless configured before Summer ’25. If you’re already using Activity 360 Reporting, Activity Metrics, Activities Analytics Dashboard, or related data, you can continue to do so until these tools are retired. To explore email data added by Einstein Activity Capture after Summer ’25, make sure you [sync email as salesforce activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&language=en_US) and use Salesforce Activity reports. See [Considerations for Sync Email as Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&type=5&language=en_US) and [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).

1. Make sure that Einstein Activity Capture is enabled.
2. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
3. Click the **Einstein Analytics for Sales Cloud** permission set, and assign it to up to five users.
    
    Assigned users can view activity reports from the Analytics tab or Analytics Studio.
4. To make that sure all other Inbox users have read-only access to the Activities dashboard, go to the **Inbox With Einstein Activity Capture** permission set. Then, make sure the **Access to View-Only Licensed Templates and Apps** permission is enabled. If you created a custom permission set for Inbox, go to it and enable the permission.
    
    Users can view activity reports from the Activities Dashboard tab, not Analytics Studio.