---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b95b02fcc3380ccc37c3b99b9329a9cb6a086d4fd4d193f3c4809e2c5a7eef87
title: Create Alerts for Survey Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87b3965a02bf0d44f88e7015f1c1c8bf4c9e6ddabe373d01bafbe63b3a8c59dc
description: Use record alerts on the Contact record page to receive alerts for survey responses. Service agents can view alerts related to customer feedback about closed cases, service quality, and more.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Alerts for Survey Responses

Use record alerts on the Contact record page to receive alerts for survey responses. Service agents can view alerts related to customer feedback about closed cases, service quality, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter or Feedback Management - Growth licenses, and IndustriesServiceExcellenceAddOn and FSCAlertFramework</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16107e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16107e73 ">To create a record alert</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16107e73 ">Read and Create permissions for the objects and fields the record alert uses</td>

          </tr>
        </tbody>
      </table>

To see record alerts, make sure your admin has added the Flexcard component to the Contact page layout.

1. To create a record alert:
    1. From the App Launcher, find and select **Record Alerts**.
    2. Click **New**.
    3. For What Record, select the record relevant to the record alert.
        
        For example, select the Contact record where you want the alert to appear.
    4. For Parent Record, select the record, such as a Case record that sets the context for the alert.
    5. Select a record alert category.
    6. Activate the record alert.
    7. Enter a subject, such as Low CSAT Score, and a detailed description.
        
        These values are visible on the record alert component on What Record.
    8. For Effective Start Date, select the date when the alert becomes active.
    9. For Valid Until Date, select the date when the record alert becomes invalid.
    10. For Snooze Until Date, select the date until when the user can snooze the alert.
    11. Select a Severity, such as Info.
        
        Severity is populated from the record alert category, if any.
    12. Save your changes.
2. To view the record alerts on a Contact record:
    1. Open a Contact record, and select the **Alerts** component.
    2. To refresh the list of alerts, click ![Refresh icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/refresh.png).

When you snooze a record alert, the Snooze Until Date field is updated for your reference.

Generate a survey invitation link, configure the invitation settings to control your survey's security, and send the invitation to contacts. You can receive alerts for survey responses on the Contact record.

![A record alert with survey response details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/ra.png)