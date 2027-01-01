---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18526643c60d7d4fbf75abb12a99e044110012af13a4c2a8fd51cb82f8fe1a64
title: Assign Customer Lifecycle Analytics User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_analytics_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_analytics_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1af30bbc6368362ff96f0ece0a8661fdccf31758c223d5040b44b50af05c07b
description: Enable users to view the Customer Lifecycle Analytics app by assigning the relevant permissions.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Assign Customer Lifecycle Analytics User Permissions

Enable users to view the Customer Lifecycle Analytics app by assigning the relevant permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions where Salesforce Surveys is enabled.</td></tr></tbody></table>

1. From **Setup**, enter Users in the Quick Find box, and then select **Users**.
2. Click the name of a user who requires access to Customer Lifecycle Analytics.
3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
4. Select permission sets.
    1. If you have the Customer Lifecycle Analytics license subscription, select both the **CRM Analytics Plus User** and **Customer Experience Analytics User** permission sets.
    2. If you have the Salesforce Feedback Management license subscription, select **CLA Analytics Base User** permission set.
5. Click **Add**, then click **Save**.
6. Repeat these steps for all the users who create and manage the Customer Lifecycle Analytics app.