---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27291a01957bc16f80815f57e1c511ca18a0c9d2afb49b0e60c4200caab7b8c0
title: Create the Out-of-Adherence Custom Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_the_out_of_adherence_custom_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_the_out_of_adherence_custom_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b0404d49faeeb4918a50a2896895e61d1d2cb765bbd66cdc0e592d991fcf9eb
description: Create a custom notification type before building the flow to enable Salesforce desktop alerts.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create the Out-of-Adherence Custom Notification

Create a custom notification type before building the flow to enable Salesforce desktop alerts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36497e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36497e69 ">To create custom notifications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36497e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Notifications, and then select **Custom Notifications**.
2. Select **New**.
3. Enter these values.
    
     
    | Field | Value |
    | --- | --- |
    | Custom Notification Name | Out of Adherence Notification |
    | API Name | Out\_of\_Adherence\_Notification |
    | Supported Channels | Desktop |
4. Click **Done**.