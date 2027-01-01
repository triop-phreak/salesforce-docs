---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7182be1a7a1d9a65bbc0269eba6d01b2115dcd875a3756424088edd1fe9dacf8
title: Value Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_resources_value_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_value_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ceaf4ed7c31ed6df34ba87370b832a9e9b7ef0632b53067f765769912965733
description: A reusable lookup table that maps source values to target values.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Value Map

A reusable lookup table that maps source values to target values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Use value maps to centralize value translation logic and reuse mappings across flows. When you update a value map, all flows that reference it use the latest mappings.

 
| Field | Description |
| --- | --- |
| **API Name** | The requirement for uniqueness applies only to elements within the current flow. Two elements can have the same API name, provided they're used in different flows. An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Description** | Explains the purpose of the value map. |
| **Source Data Type** | The data type of input values that the value map looks up. |
| **Target Data Type** | The data type of output values that the value map returns. |
| **Value Map Entries** | Each entry contains a source value and its mapped target value. |
| **Default Behavior** | Specifies how the flow handles an unmapped source value. |

## Default Behavior Options for Unmapped Values

 
| Option | Behavior |
| --- | --- |
| **Fail the flow** | If the value map lacks the source value, the flow fails at run time. |
| **Pass through as an unmapped value** | If no mapping exists, the flow outputs the source value. |
| **Define a default value** | If no mapping exists, the flow uses the configured default target value. Without a default value, the flow passes through the source value. |