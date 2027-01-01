---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f03169f1368f10baa76961e506affbff306d264b5ac04138f7644470b68e7bc2
title: Prepare for Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_prepare_for_oci_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_prepare_for_oci_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 152ed5dbcff0cc9b2e53d0974ab7c19eaab0089746ea0e346fc554a367b68c6a
description: Prepare your org and other components before integrating Omnichannel Inventory.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Prepare for Omnichannel Inventory

Prepare your org and other components before integrating Omnichannel Inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong>. On Mobile, you can view record pages but can’t use other Omnichannel Inventory features.</td></tr></tbody></table>

- If you plan to integrate with Salesforce Order Management, first [implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&language=en_US).
- If you aren’t using Salesforce Order Management, define a set of fulfillment location types, such as Warehouse and Retail Store. Add them to the Location Type picklist on the Location object. For details about the location object, see [Location](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_location.htm) in the Object Reference.

- Plan how you want to handle data imports from an external system of record, such as a WMS.
- Select the physical and virtual inventory locations to include in the Omnichannel Inventory location graph. When using D2C Commerce, your location graph is limited to one location and one location group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_note.png)
    
    Note Changing the location graph after uploading inventory data can cause performance issues. See [Manage Locations and Location Groups](https://help.salesforce.com/articleView?id=commerce.inv_manage_locations_and_location_groups.htm&language=en_US) in Salesforce Help.
- Determine how to transfer existing inventory data import processes from your store to Omnichannel Inventory.
- Prepare when to switch from your existing implementation to the integrated system. For example, you can plan an order moratorium while switching to the new system to manage availability data.
- Explore whether other existing customizations or business processes can benefit from being reimplemented in Omnichannel Inventory.