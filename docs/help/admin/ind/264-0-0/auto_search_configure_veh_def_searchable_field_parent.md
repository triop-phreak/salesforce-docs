---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da6b2cf035ee369f52678fb3dcdc8d991926173a5996328d7de466202f93ced9
title: Set Up Vehicle Definition Search in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_configure_veh_def_searchable_field_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_configure_veh_def_searchable_field_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a77699adbf29858509720caad22de9b25b83e044c8205e3a28e971b36e7d9df
description: Set up Criteria-Based Search and Filter features in Automotive Cloud to help users search and filter vehicle definition data. Design your own search experience by using the Vehicle Definition Searchable Field object that combine fields from multiple objects to create a searchable inventory data set. Decide which fields to use as query criteria, which fields to use for result display, and which fields to use to sort and aggregate the results.
products:
  - Automotive
release: "264"
---
# Set Up Vehicle Definition Search in Automotive Cloud

Set up Criteria-Based Search and Filter features in Automotive Cloud to help users search and filter vehicle definition data. Design your own search experience by using the Vehicle Definition Searchable Field object that combine fields from multiple objects to create a searchable inventory data set. Decide which fields to use as query criteria, which fields to use for result display, and which fields to use to sort and aggregate the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Key Steps in the Vehicle Definition Search Workflow](https://help.salesforce.com/s/articleView?id=ind.auto_search_configure_veh_def_searchable_field_objects.htm&release=264.0.0&type=5)**  
    Before you set up a search configuration, understand the vehicle definition search workflow in Automotive Cloud.
- **[Create a Search Criteria Configuration for Vehicle Definition Search](https://help.salesforce.com/s/articleView?id=ind.auto_search_setupconfigure_a_vehicle_inventory_search_configuration_for_veh_def_searchable_field.htm&release=264.0.0&type=5)**  
    Create a search criteria configuration to design the vehicle definition search experience for your users. You can define which fields users use as filter criteria and which fields they see for the search results. You can also select which fields the users can use to sort and aggregate the results. Finally, you can select which actions the user can take on the search records and define the location parameters.
- **[Create a Searchable Object Configuration for Vehicle Definition Search](https://help.salesforce.com/s/articleView?id=ind.auto_search_setupconfigure_a_searchable_object_configuration_for_vehicle_def_search.htm&release=264.0.0&type=5)**  
    To define how data is updated in the Vehicle Definition Searchable Field object, which is used as the basis of vehicle definition search, create a searchable object configuration. To create and update Vehicle Definition Searchable Field records, select the Data Processing Engine definition that transforms data from multiple source objects.