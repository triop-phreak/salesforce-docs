---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edb64f9e2c87965c623db5ab81402f01487b618d121343295757839a42a9de20
title: Attach Quip Document to Record Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_attach_doc_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_attach_doc_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 010406917c8fda8db08ec765d8d51a9863157d2cf399dc0418df8cf29474f3e0
description: Attach a document to a Salesforce record. Linked documents show up in the Quip Associated Documents component.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Attach Quip Document to Record Action

Attach a document to a Salesforce record. Linked documents show up in the Quip Associated Documents component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Attach Quip Document to Record**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Input Parameter | Description |
| --- | --- |
| **Document URL** | The URL of the document that you want to attach to a Salesforce record. For example: https://salesforce.quip.com/GVnGbtEasAGa |
| **Salesforce Record ID** | ID of the Salesforce record that you want to attach your document to. |

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Content Document Link ID** | The ID of the link between the document and the record where it’s attached. The Attach Quip Document to Record flow action creates a Content Document object that references the document. It also creates a Content Document Link object that maps the record to the Content Document object. |

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")