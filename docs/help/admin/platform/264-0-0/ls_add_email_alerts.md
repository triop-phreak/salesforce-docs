---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88e9301b95d14b53c3e7a9012ed8be2747824160a7d092ecc56cc75d04582162
title: Add Email Alerts to the Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_email_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_email_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d75f5648816bc81399f21f094c03708407e5c437f93e72a157660674c164c3f
description: "Link the email templates that you created to the action in the approval process: Initial Submission Actions, Final Approval Actions, Final Rejection Actions, and Recall Actions."
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Email Alerts to the Approval Process

Link the email templates that you created to the action in the approval process: Initial Submission Actions, Final Approval Actions, Final Rejection Actions, and Recall Actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Approval Processes, and then click **Approval Processes**.
2. Select the approval process to which you want to add the email alerts.
3. Under the selected action, click **Add New**, and then select **Email Alert**.
    
    For example, under the Initial Submission Actions, click **Add New**, and then select **Email Alert.**.
4. Enter a description for the email alert.
5. Select an email template for the approval process.
6. For the Recipient Type field, from the Search dropdown list, select **User**.
7. For the Recipients field, under the Available Recipients list, select the recipients for the email alert.
8. To move the selected recipients to the Selected Recipients list, click **Add**.
9. Save your changes.