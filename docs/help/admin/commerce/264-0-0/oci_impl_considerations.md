---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 746522731e66fa98febd2cf0cb0ce1ccbb8d9c8e0a46c6ea27745615518e4197
title: Considerations for Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 020d046f172efa716a64d1254091084f632d9dac823126dd6fe16a492a9d1605
description: Keep these considerations in mind when designing your system.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Considerations for Omnichannel Inventory

Keep these considerations in mind when designing your system.

- How to handle data imports from an external system of record, such as a WMS.
- Which physical and virtual inventory locations to include in the Omnichannel Inventory location graph.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_note.png)
    
    Note The location graph is a complex topic, and changing it after uploading inventory data can cause performance issues. For more information, see [Locations and Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_locations_and_location_groups.htm&language=en_US) in Salesforce Help.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_note.png)
    
    Note When using D2C Commerce, your location graph is limited to one location and one location group.
- How to transfer any existing inventory data import processes from your current storefront to Omnichannel Inventory.
- How to manage the cutover from your existing implementation to the integrated system. For example, you can plan an order moratorium while switching to the new system for managing availability data.
- Whether any existing customizations or business processes can benefit from being reimplemented in Omnichannel Inventory.