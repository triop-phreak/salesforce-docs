---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f76d8a2da7f0cf3325caa5c67cda12fe0be5a55a9bf759d9217d9edfae6b9822
title: Adding Assets to a Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_assets_to_data_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_assets_to_data_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 566f350b706460d5f6602f251a636722bbf2e0d123642a18f119129806e4de37
description: A data space acts as a logical partition for organizing your data. The app places your assets in the Default data space. However, if other data spaces are available in Data 360, you can add assets to one of them.
products:
  - Tableau Next
release: "264"
---
# Adding Assets to a Data Space

A data space acts as a logical partition for organizing your data. The app places your assets in the Default data space. However, if other data spaces are available in Data 360, you can add assets to one of them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Data spaces enable you to categorize your data, metadata, and processes, such as by brand, region, or department. This categorization can control user access, ensuring users only see and work with data relevant to their specific category.

A default dataspace is always available and cannot be changed. When a Data Lake Object is created, the ‘default’ dataspace is associated to the DLO. Users can optionally change the dataspace or add dataspace available in the system to the DLO.

![Enabling a full refresh.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_assets_to_data_space.png)

Users can also manage dataspaces on the DLO by opening the DLO and using the Actions on the DLO page.

![DLO action menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_assets_to_data_space_2.png)

#### See Also

- [_Salesforce Help_: Data Spaces](https://https://help.salesforce.com/s/articleView?id=data.c360_a_dataspaces.htm&language=en_US&type=5)
- [_Salesforce Help_: Turn on Acceleration for Data Connections](https://help.salesforce.com/s/articleView?id=analytics.tua_data_enable_acceleration.htm&language=en_US)