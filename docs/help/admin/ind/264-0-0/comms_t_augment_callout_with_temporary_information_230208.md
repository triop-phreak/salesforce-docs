---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05d8fbbd9ca1abc5ebbe495135fd8982543ca90cf7a13b1a57cc21fdd1ae711f
title: Augment Callout with Temporary Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_augment_callout_with_temporary_information_230208.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_augment_callout_with_temporary_information_230208.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 623107c36232472a2dbca517f7f8bbdfed848b22f22a450e705466f3e42f4c28
description: Augmenting a callout with temporary information combines the Grouping pattern with the Event Service pattern to achieve the desired result. You interact with the Device Inventory and inform the system of all the STBs leased to the customer.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Augment Callout with Temporary Information

Augmenting a callout with temporary information combines the Grouping pattern with the Event Service pattern to achieve the desired result. You interact with the Device Inventory and inform the system of all the STBs leased to the customer.

Considering the example of Basic Channel Pack with an attribute named TVA Sport that controls whether the customer has access to the TV Sport Application, you may have a new requirement where you need to add more information from the TV Service and Order to the callout to the Device Inventory. However, this information should not be persisted because it is only relevant to the current order:

1. Create a new technical specification Order Info.
2. Configure this product to be NotAssetizable.
3. Configure the Order Info as a child of Device Inventory to ensure the Device Inventory is sent in the callout together with the other RFS CPE specs.
4. Create a decomposition relationship between TV Service and the newly created Order Info.
    
    ![A chart showing the decomposition relationships of a TV Offer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_augment_callout.png)