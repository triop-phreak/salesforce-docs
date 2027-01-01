---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bb0cf4ea7ca7fa1f48645a86530d4a59aae076e32e577be9eb8e5d0c9875615
title: Remove Quip Document from Folder Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_remove_from_folder.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_remove_from_folder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52e9e6d16814878da8ee04e06a5d4d7255980fdaa1dccf98e302fb3dad153ed0
description: Remove a Quip document from a folder. Make a shared Quip document private again.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Remove Quip Document from Folder Action

Remove a Quip document from a folder. Make a shared Quip document private again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Remove Quip Document from Folder**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Input Parameter | Description |
| --- | --- |
| **Document URL** | URL of the document that you want to remove from a folder. |
| **Folder URL** | URL of the folder that you want to remove the document from. |

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Document ID** | ID of the removed document |
| **Document Link** | URL of the removed document |
| **Document Title** | Title of the removed document |

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")