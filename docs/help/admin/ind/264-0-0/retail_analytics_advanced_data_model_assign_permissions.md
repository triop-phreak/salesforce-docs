---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 546587a5d439511197d5d00b9c24ef4ba9494e10affd7e04fc0ea1c4dc77d02a
title: Assign Advanced Data Model Analytics Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_analytics_advanced_data_model_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_analytics_advanced_data_model_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba71aa8467e1f1a3779b0b8701701aaf5e9ae36b9899b83595a0fc5cd2c4c990
description: Assign relevant permissions to admin and users to manage the Analytics for Consumer Goods - Advanced Data Model app.
products:
  - Consumer Goods
release: "264"
---
# Assign Advanced Data Model Analytics Permissions

Assign relevant permissions to admin and users to manage the Analytics for Consumer Goods - Advanced Data Model app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Analytics for Consumer Goods - Advanced Data Model is available as part of the Consumer Goods Cloud Intelligence or CRM Analytics for Consumer Goods add-on.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click the name of the user to whom you want to assign permissions.
3. Click **Permission Set Assignments** | **Edit Assignments**
4. Assign the user necessary admin permissions.
    
    - Select the **RI for CG Admin** permission set, if you’re using Consumer Goods Cloud Intelligence add-on.
    
    - Select the **CG Analytics Admin** and **CRM Analytics Plus Admin** permission sets, if you’re using CRM Analytics for Consumer Goods Cloud add-on.
5. Assign the user necessary user permissions.
    
    - Select the **RI for CG User** permission set, if you’re using Consumer Goods Cloud Intelligence add-on.
    
    - Select the **CG Analytics User** and **CRM Analytics Plus User** permission sets, if you’re using CRM Analytics for Consumer Goods Cloud add-on.
6. Add the permission set, and then save your changes.