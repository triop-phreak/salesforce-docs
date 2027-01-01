---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2071cbc4cef5c101e2f00d6e054cb3b7b716501fa3c5b4a529aec2d586dbeb29
title: Data Space Mapping Filter Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_space_filter_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_space_filter_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46839b8ab8aff0700038d687d194130e889c4933d8383929c524b31327cdb8ec
description: Use these operators to define filters when mapping Data Lake Objects (DLOs) to a data space. These filters make sure that only the relevant subset of your data is accessible within a specific data space.
products:
  - Data 360
release: "264"
---
# Data Space Mapping Filter Operators

Use these operators to define filters when mapping Data Lake Objects (DLOs) to a data space. These filters make sure that only the relevant subset of your data is accessible within a specific data space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

| Operator | Description | Supported Data Types |
| --- | --- | --- |
| Is Equal To | Matches values that are the same as the specified value. | Text, Number, Boolean |
| Is not Equal To | Matches values that aren’t the same as the specified value. | Text, Number, Boolean |
| Is In | Matches if the value is found within a provided list. | Text, Number |
| Is Not In | Matches if the value isn’t found within a provided list. | Text, Number |
| Contains Any | Matches if the field contains any of the specified values. | Text, List |
| Is Greater Than | Matches values that are higher than the specified value. | Number, Date, DateTime |
| Is Less Than | Matches values that are lower than the specified value. | Number, Date, DateTime |
| Last Number of Days | Matches values that fall within the specified number of past days. | Date, DateTime |