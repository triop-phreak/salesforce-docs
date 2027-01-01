---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30c691cb9f828da23475ba169bc120816b25a7ba1240002e99b3c4214f00822f
title: Cardinality of Child Products in a Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cardinality_of_child_products_in_a_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cardinality_of_child_products_in_a_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d7dd9989edf14bb39923fc23603cabfc5b0851a630d8c778403cfaacffca2fb
description: For each child item in a bundle, there is a minimum and a maximum quantity, as well as the default quantity. When creating a bundle, a product administrator sets up these cardinality values.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Cardinality of Child Products in a Bundle

For each child item in a bundle, there is a minimum and a maximum quantity, as well as the default quantity. When creating a bundle, a product administrator sets up these cardinality values.

For instance, the Admin adds bundle A, which brings along Child1, Child2, and Child3 (say, Triple-Play as the parent and you get internet, catv, and phone). Let's say that the default is that you get one of each. But you might want 2 or 3 set-top boxes for your CATV. The Min and Max parameters would say that you must have at least the Min number and you cannot have more than the Max number. The code rolls back any quantity change outside of the Min and Max values.

**Example of Product Child Items in the Mexico Bundle Product**

![Example of a product bundle with five product child items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_productchilditems.png)

This appears on an order, quote, or opportunity as the following:

![Example of the Mexico television bundle with child products of different channels in Spanish.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_productchilditemsinmanager.png)

The following code is an example to enforce the cardinality of PCIs.

```
DefaultHandleActionImplementation.updateProduct() when update is to Quantity
if LineNumber__c length() < 5 this is top level item skip constraint logic query to get Product2.Id and Name from PricebookEntry which allows query
for ProductChildItem Min / Max
if Min < >null - need to enforce contraint
if Qty >= Min && Qty <= Max update Qty
else create message which posts to exception
else - update Qty
else - update Qty
```