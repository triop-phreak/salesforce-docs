---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9eeec13b04edfef94771a5a290f871a81ab475ff2676402031cb32398509974
title: Bindings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_pageheader_binding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pageheader_binding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f797a477d67c4ddfa03449162d58ba5a4d2e2d9710f3b931acb5b8986117d572
description: The Bindings element defines a container element that contains all the resource and binding data for UI controls.
products:
  - Consumer Goods
release: "264"
---
# Bindings

The Bindings element defines a container element that contains all the resource and binding data for UI controls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

Bindings are the connection between data and the UI layouts. For example, lists and Item List Layout, or list item data and item layout rows.

The PageHeader element in the SplitScreenPage pattern includes a child node called SplitScreenButtons, which has two child nodes, LeftSectionButton and RightSectionButton. Each node has a Bindings-Node to maintain a label and an image.

The table lists the attributes of PageHeader in the SplitScreenPage pattern. Each child node has these properties.

   
| Attribute | Description | Data Type | Required? |
| --- | --- | --- | --- |
| defaultLabel | Default label of the button | String | Yes |
| Id | Id of the label | String | No (default FALSE) |
| Id | The image to display in the button | Id of any image resources available in the project | No (defaults to no image displayed) |

Here’s is an example snippet of the Page Header in the SplitScreenPage pattern:

```markup
<SplitScreenButtons>
  <LeftSectionButton>
    <Bindings>
    <Resource target="Text" type="Label" id="MapLabelId" defaultLabel="Map" />
    <Resource target="Icon" type="Image" id="MapIcon" />
   </Bindings>
  </LeftSectionButton>
  <RightSectionButton>
   <Bindings>
    <Resource target="Text" type="Label" id="AgendaLabelId" defaultLabel="Agenda" />
    <Resource target="Icon" type="Image" id="AgendaIcon" />
   </Bindings>
  </RightSectionButton>
 </SplitScreenButtons>
```