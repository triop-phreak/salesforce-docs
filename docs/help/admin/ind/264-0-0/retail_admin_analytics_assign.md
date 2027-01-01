---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92637b82c3c4a52914add2e9bade0c5092a498137557ad3ff7af9c552e0058e3
title: Assign Analytics for Consumer Goods Administrator Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_analytics_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b6c463bf8ce019d9e7d2524dc516d65e43ae9a7b15efee667bf170de12bc3d1
description: Enable admins to create and manage the Analytics for Consumer Goods app by assigning the relevant permissions.
products:
  - Consumer Goods
release: "264"
---
# Assign Analytics for Consumer Goods Administrator Permissions

Enable admins to create and manage the Analytics for Consumer Goods app by assigning the relevant permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Note: Analytics for Consumer Goods is available as part of the Consumer Goods Cloud Intelligence or CRM Analytics for Consumer Goods add-on.

1. From Setup, enter Users in the Quick Find box, and then select **Users**.
2. Click the name of a user with the System Administrator profile.
3. Click **Permission Set Assignments** and then click **Edit Assignments**.
4. Assign the user necessary admin permissions.
    
    - Select the **RI for CG Admin** permission set, if you’re using Consumer Goods Cloud Intelligence add-on.
    
    - Select the **CG Analytics Admin** and **CRM Analytics Plus Admin** permission sets, if you’re using CRM Analytics for Consumer Goods Cloud add-on.
5. Click **Add**, then click **Save**.
6. Repeat Steps 2–5 for all users who create and manage the Analytics for Consumer Goods app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note For Analytics Cloud Integration User, add the Action Plan permission set.