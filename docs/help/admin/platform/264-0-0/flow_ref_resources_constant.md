---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52a93977088c59746ba2c3cacb9eb6457c90203815cb61deaea4e8399c434840
title: Constant Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_resources_constant.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_constant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31ee2a21d08b10b92d722dfac5a929be512c2e9bfade608cb8a574d9dc7df9e5
description: Store a fixed value that can be used but not changed throughout a flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Constant Resource

Store a fixed value that can be used but not changed throughout a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| **API Name** | The requirement for uniqueness applies only to elements within the current flow. Two elements can have the same API name, provided they're used in different flows. An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Description** | Helps you differentiate the constant from other resources. |
| **Data Type** | Determines the type of value that the constant can store. You can’t change the data type of a previously saved constant. |
| **Value** | The constant’s value. This value doesn’t change throughout the flow. |

#### See Also

- [Flow Resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&release=264.0.0&type=5 "Each resource represents a value that you can reference throughout the flow.")