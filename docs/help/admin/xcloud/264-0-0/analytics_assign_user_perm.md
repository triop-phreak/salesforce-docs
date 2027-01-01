---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc688ef1c3df61ebbf558a35c27137ffe1a0588691bfad1caa7d0bdbadbca61b
title: Assign Analytics for Loyalty User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_assign_user_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_assign_user_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df6384a001ef9c4a36000615e002db5a7153a2874148755d9d9f57f90e37b3f3
description: Allow your users to view the Analytics for Loyalty app by assigning the relevant permissions.
products:
  - Loyalty Management
release: "264"
---
# Assign Analytics for Loyalty User Permissions

Allow your users to view the Analytics for Loyalty app by assigning the relevant permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click the name of a user who requires access to Loyalty Analytics.
3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
4. Select permission sets.
    - If you have the Loyalty Analytics Plus subscription, select both the **CRM Analytics Plus User** and **Loyalty Analytics User** permission sets.
    - If you have only the Loyalty Analytics Base subscription, select **CLAAnalytics Base User** permission set.
5. Click **Add**, then save your changes.
6. Repeat Steps 2–5 for all users who view the Analytics for Loyalty app.