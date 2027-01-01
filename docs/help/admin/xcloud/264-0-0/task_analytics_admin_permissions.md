---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dc2b2a950e6b2f52384fae1058e8ea9588f7a0c8ad439c8786b8142f8a082a0
title: Assign Customer Lifecycle Analytics Administrator Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_analytics_admin_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_analytics_admin_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75d535ef8dcaf6a43ea4cab4ff9009707ffad1b87cdf34735dce0078853c3a7d
description: Enable admins to create and manage Customer Lifecycle Analytics app by assigning the relevant permissions.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Assign Customer Lifecycle Analytics Administrator Permissions

Enable admins to create and manage Customer Lifecycle Analytics app by assigning the relevant permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions where Salesforce Surveys is enabled.</td></tr></tbody></table>

1. From **Setup**, enter Users in the Quick Find box, and then select **Users**.
2. Click the name of the user who requires administrator access to Customer Lifecycle Analytics.
3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
4. Select permission sets.
    - If you have the Customer Lifecycle Analytics license subscription, select both the **CRM Analytics Plus Admin** and **Customer Experience Analytics Admin** permission sets.
    - If you have the Salesforce Feedback Management license subscription, select **CLA Analytics Base Admin** permission set.
5. Click **Add**, then click **Save**.
6. Repeat Steps 2–5 for all the users who create and manage the Customer Lifecycle Analytics app.