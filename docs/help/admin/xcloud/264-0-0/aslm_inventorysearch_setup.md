---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6acdade35bb40e8941b160488ebe647c16dcdc69d3d5db4e24860dde263f84fa
title: Inventory Search and Transfer Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorysearch_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b453ba52d12cfc5c535b130c27fb0a7f0a96cb4aca237ad2aabb89d5558c8deb
description: Set up and configure Inventory Search and Transfer to help inventory managers and service managers search for and transfer products across inventory locations. Assign the required permissions to users who set up and use the search experience. Design the inventory search experience by using Criteria-Based Search and Filter. Set up the search experience quickly by using the Product Inventory Searchable Field object, the Product Inventory Searchable Field data processing engine template, and the Product Transfer lightning web component.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Search and Transfer Setup

Set up and configure Inventory Search and Transfer to help inventory managers and service managers search for and transfer products across inventory locations. Assign the required permissions to users who set up and use the search experience. Design the inventory search experience by using Criteria-Based Search and Filter. Set up the search experience quickly by using the Product Inventory Searchable Field object, the Product Inventory Searchable Field data processing engine template, and the Product Transfer lightning web component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_important.png)

Important Make sure you review the [available resources](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&type=5&language=en_US) on Criteria-based Search and Filter before you set up Inventory Search and Transfer.

Watch this video to understand how to set up an inventory search experience for searching and transferring inventory across locations by using Criteria-Based Search and Filter.

If you aren’t able to watch the view in full screen, open the video on a new tab: [Set Up Inventory Search and Transfer](https://salesforce.vidyard.com/watch/SBw5AbpvmmEPd4S7SWF3T3).

- **[Inventory Search and Transfer Data Model](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_data_model.htm&release=264.0.0&type=5)**  
    The Inventory Search and Transfer data model includes objects and fields that you can use to store information about your inventory, inventory locations, and accounts, and build a search experience for your inventory.
- **[Permissions for Inventory Search and Transfer](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_permissions.htm&release=264.0.0&type=5)**  
    Salesforce admins, inventory managers, partner users, and other users that manage inventory require permissions to set up and use Inventory Search and Transfer.
- **[Enable Inventory Operation Settings](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_enable_inventory_operation_settings.htm&release=264.0.0&type=5)**  
    To let users relate product transfers or disbursements that share the same source location to a single inventory operation, turn on Inventory Operation Settings.
- **[Configure a Searchable Object for Inventory Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_searchableobject.htm&release=264.0.0&type=5)**  
    Create a searchable object configuration to define the object that's the basis of the search experience, how the object's data is updated, and how the object's data is used in the search experience. You can also define how the object's data is aggregated, parsed, and shown in the search criteria and results. You can use a searchable object configuration in multiple search criteria configurations. For your inventory search experience, use the Product Inventory Searchable Field as the searchable object and use an activated copy of the Update Product Inventory Searchable Field Values data processing engine (DPE) definition template to update the object's data.
- **[Configure the Product Transfer Action for Inventory Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_transferaction.htm&release=264.0.0&type=5)**  
    Define the types of actions that users can perform on search results. Create action configurations to help users launch Flow, Lightning Web Component, or Omniscript-based actions. For your inventory search experience, help users transfer products by creating an action configuration with the prebuilt Product Transfer lightning web component. The Product Transfer lightning web component is a workflow that helps users transfer serialized and non-serialized products across inventory locations.
- **[Create a Search Criteria Configuration for Inventory Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_searchcriteria.htm&release=264.0.0&type=5)**  
    Create a search criteria configuration to design the inventory search experience for your users. You can define the fields from the searchable object that can be used as search criteria and shown in the search results. You can also define the display format of the search result and how search results can be filtered, grouped, aggregated, and sorted. You can also define the actions that users can take on the search results. For your inventory search experience, create a search criteria configuration based on the Product Inventory Searchable Field object and the Product Transfer search action.