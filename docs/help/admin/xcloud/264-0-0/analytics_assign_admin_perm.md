---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d67ac889159c9654ebb3e67adcbda0e0eaf6607dbebb9a5e373f97b21d40ecdb
title: Assign Analytics for Loyalty Administrator Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_assign_admin_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_assign_admin_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75ca6be4161a076d1ce3007911d6391b596bc344e53ed2871d5378ba8d55da4b
description: Allow admins to create and manage the Analytics for Loyalty app by assigning admin permissions.
products:
  - Loyalty Management
release: "264"
---
# Assign Analytics for Loyalty Administrator Permissions

Allow admins to create and manage the Analytics for Loyalty app by assigning admin permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click the name of a user with the System Administrator profile.
3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
4. Select permission sets.
    - If you have the Loyalty Analytics Plus subscription, select both the **CRM Analytics Plus Admin** and **Loyalty Analytics Admin** permission sets.
    - If you have only the Loyalty Analytics Base subscription, select **CLAAnalytics Base Admin** permission set.
5. Click **Add**, then save your changes.
6. Repeat Steps 2–5 for all users who create and manage the Analytics for Loyalty app.