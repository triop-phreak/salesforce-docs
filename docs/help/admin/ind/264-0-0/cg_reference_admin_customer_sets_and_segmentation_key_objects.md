---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42ec374b222a67b81fa82812e8811edc6f381d999c5deb52ce7cffb100d9ce34
title: Customer Sets and Segmentation Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_customer_sets_and_segmentation_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_customer_sets_and_segmentation_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4de7e096f63c184a9f748ab87fe8e417b3ffd797e394a092af039fcecfb59ad9
description: Prioritize and plan activities at a group level by using Customer Sets objects.
products:
  - Consumer Goods
release: "264"
---
# Customer Sets and Segmentation Key Objects

Prioritize and plan activities at a group level by using Customer Sets objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects to manage customer sets and segmentation.

![Objects under Customer Set and Segmentation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_customersets_and_segmentation_keyobjects.png)

  
| Object | API Name | Description |
| --- | --- | --- |
| Account | Account | Information on customers with whom you conduct business. An account can be a retailer, distributor, wholesaler, or consumer. |
| Customer Set | cgcloud\_\_Account\_Set\_\_c | Set of customers who perform similar tasks such as promotion, pricing, or activities. A customer set can be created manually, integrated through an external system, or added via segmentation rules. |
| Customer Set Customer | cgcloud\_\_Account\_Set\_Account\_\_c | Association to assign a customer to a customer set. |
| Customer Set Manager | cgcloud\_\_Account\_Set\_Manager\_\_c | Association between a customer set and a user. Use a customer set manager for sharing rules for promotions. Use this object to assign a user to a customer set. |
| Org Unit | cgcloud\_\_Org\_Unit\_\_c | Smallest units of an organization, such as a department or a branch office. For example, NTO California org unit under Northern Trail Outfitters (NTO) for the org level type, Sales. You can create multiple types of org units within one organization. You can create org units based on physical territories for sales teams or logical org units for service teams. |
| Segmentation Rule | cgcloud\_\_Segmentation\_Rule\_\_c | A rule that associates Segmentation Rule Definition, Segmentation Rule Template, and Account with the Customer Set. You need segmentation rules to create customer sets. |
| Segmentation Rule Definition | cgcloud\_\_Segmentation\_Rule\_Def\_\_c | SOQL query with the filter criteria to create customer sets. The object also defines whether the accounts are filtered based on the account or org unit hierarchy to create customer sets. |
| Segmentation Rule Definition Column | cgcloud\_\_Segmentation\_Rule\_Def\_Column\_\_c | Defines fields and their attributes such as Field Type, Field Default, Field Default Digits, and more in the Segmentation Rule Definition object. |
| User | User | Specific business roles for a sales org. Users conduct retail activities based on the defined role (for example: sales rep or supervisor). |