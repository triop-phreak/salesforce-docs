---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3416a68ad9aeb44c9b47d84b640313bb96f08fa1f626308121eba801101627a8
title: Explore Omnistudio Components for Vehicle Inventory Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_omni_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_omni_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eca0baba7afa7c03bda20474bf4914d9f6216adb15cef4c22f08420b7c634d20
description: Use the card-based format in the Criteria-Based Search and Filter component to view vehicle search results in a simplified manner. Access search results faster through a display of relevant vehicle attributes on separate cards instead of a table.
products:
  - Automotive
release: "264"
---
# Explore Omnistudio Components for Vehicle Inventory Search

Use the card-based format in the Criteria-Based Search and Filter component to view vehicle search results in a simplified manner. Access search results faster through a display of relevant vehicle attributes on separate cards instead of a table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The following predefined Omnistudio components are available in Automotive Cloud.

  
| Name | Component Type | Description |
| --- | --- | --- |
| VehicleSearchCardViewList | Flexcard | Shows the results as a list of cards when users search for vehicles based on specific criteria. |
| VehicleSearchResultCard | Flexcard | Shows each card in a results list when users search for vehicles based on specific criteria, and shows key information such as stock code, vehicle identification number, exterior color, market price, make and model name. |
| VehicleSearchResultLocationCard | Flexcard | Shows the location of a vehicle on each card as a hyperlink in a results list. Users can easily navigate to the Location record for a specific vehicle. |
| VehicleSearchGetVehicleDetails | Integration Procedure | Gets the list of Vehicle IDs based on the search criteria and iterates over the list to get details of each record. |
| VehicleSearchExtractVehicleDetails | Data Mapper | Extracts details about each vehicle based on the search criteria and renders the information in a format that's compatible with a card-based view. |