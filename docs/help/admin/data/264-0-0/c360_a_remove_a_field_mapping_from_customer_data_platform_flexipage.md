---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32682f41f072e52eb1586c8ddc5c8be6bca8037137ef083f34b9a9e4000b4eee
title: Remove a Field from a Data 360 Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_remove_a_field_mapping_from_customer_data_platform_flexipage.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_remove_a_field_mapping_from_customer_data_platform_flexipage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39b5c5b3bea7af552dc41ad1f72250cff01d0a6660549f5d36c630b95134b368
description: A FlexiPage represents the metadata associated with a Lightning page. A Lightning page is a customizable screen made up of regions containing Lightning components. A Lightning page is created only for derived data model objects (DMO) that have unified objects such as UnifiedIndividual and UnifiedAccount. You can remove a field from the Data 360 page to remove field mappings.
products:
  - Data 360
release: "264"
---
# Remove a Field from a Data 360 Page

A FlexiPage represents the metadata associated with a Lightning page. A Lightning page is a customizable screen made up of regions containing Lightning components. A Lightning page is created only for derived data model objects (DMO) that have unified objects such as UnifiedIndividual and UnifiedAccount. You can remove a field from the Data 360 page to remove field mappings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

If you want to unmap a field from all DLOs that are mapped to the unified objects of a derived DMO, first remove the field from the Data 360 page.

1. In the Data 360, navigate to either the Data Explorer or the Profile Explorer tab.
    
    - If you’re using the Data Explorer tab, select **Data Model Object** and a unified object, such as UnifiedIndividual.
    - If you’re using the Profile Explorer tab, select a unified object and the attributes to use as filters.
2. Click the view link.
3. In the top right, click the gear icon, and select **Edit Page**.
4. In the Lightning App Builder, click the unified object component that you want to unmap. The available fields are listed in the right pane.
5. Under the field list, click **Select**.
6. Move the fields that you want to unmap to the left side and then save the page.