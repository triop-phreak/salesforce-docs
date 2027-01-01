---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 223ae340fa970c0bc81876bdc4792c8430c89232031474c80a1f2a0e1d503c0f
title: Add Quip Document to Folder Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_add_doc_folder.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_add_doc_folder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4488782f0481e658d2ac322621fc8638c32d2f0baeeb93647471077cf4a2fc76
description: Add a document to a folder to organize and share your documents.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add Quip Document to Folder Action

Add a document to a folder to organize and share your documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Add Quip Document to Folder**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Input Parameter | Description |
| --- | --- |
| **Document URL** | URL of the document that you want to add to a folder. |
| **Folder URL** | URL of the folder where you want to add the document. |

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Document ID** | ID of the added document |
| **Document Link** | URL of the document added to the folder |
| **Document Title** | Title of the added document |

[Watch an Account Plan Automation Demo](https://salesforce.vidyard.com/watch/NzZb6RFrBmdD8yPpcPM5bH) (2 minutes)

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")