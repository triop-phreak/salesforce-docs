---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6536162d04eebbc87025e9ab51249317e9434438e48ac5c84343ea7e9ab849bf
title: Sales Folder Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_sales_folder_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_sales_folder_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfe0f33ac13707a92207b41f3fd1f9353bfd433c1ceaa9de0fd3389b8e3dbd2c
description: Manage and publish content to support sales reps during sales pitches by using the Sales Folder objects. You can link a sales folder to a customer or an org unit.
products:
  - Consumer Goods
release: "264"
---
# Sales Folder Key Objects

Manage and publish content to support sales reps during sales pitches by using the Sales Folder objects. You can link a sales folder to a customer or an org unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects that are part of the Sales Folder.

![Objects under Sales Folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_salesfolder_keyobjects.png)

  
| Object | API Name | Description |
| --- | --- | --- |
| Sales Folder Template | cgcloud\_\_Sales\_Folder\_Template\_\_c | Template to create a sales folder. |
| Sales Folder | cgcloud\_\_Sales\_Folder\_\_c | Details of a sales folder. During sales pitches, you can support sales reps by using the sales folder to manage and publish content. |
| Account | Account | Information on customers with whom you conduct business. An account can be a retailer, distributor, wholesaler, or consumer. |
| Advanced Promotion | cgcloud\_\_Promotion\_\_c | Agreements between a manufacturer and a customer to increase revenue and market share by using temporary price reductions or in-store displays. |
| Org Unit | cgcloud\_\_Org\_Unit\_\_c | Smallest units of an organization, such as a department or a branch office. For example, NTO California org unit under Northern Trail Outfitters (NTO) for the org level type, Sales. You can create multiple types of org units within one organization. You can create org units based on physical territories for sales teams or logical org units for service teams. |
| Promotion Sales Folder | cgcloud\_\_Promotion\_Sales\_Folder\_\_c | Association between the Promotion and the Sales Folder objects. Use this object to link sales folders with promotions. |
| Sales Folder Sell Sheet | cgcloud\_\_Sales\_Folder\_Sell\_Sheet\_\_c | Association between the Sales Folder and the Sell Sheet objects. Use this object to link sell sheets with sales folders. |
| Sell Sheet | cgcloud\_\_Sell\_Sheet\_\_c | This object groups attachments in the sales folders. For example, one sell sheet for Halloween with the attachment links for different Halloween videos, one sell sheet with the attachment links for different Christmas pictures, and another sell sheet with attachment links for 4th of July celebration videos. |