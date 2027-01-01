---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45ca4c522477726ff1fa9a2d204ddf491f82d632e2e3f7e3d11730bec1986ec9
title: Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 313b6d17473d14a5f114f63c23a62b760ca62c800d83d7d5d871a5ea47c565fa
description: The Items element defines which itempattern is used for the items of a list and which data is displayed using this pattern.
products:
  - Consumer Goods
release: "264"
---
# Items

The Items element defines which itempattern is used for the items of a list and which data is displayed using this pattern.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the Items element attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | Identification of this Items element | Any string | yes |
| itemPattern | The itempattern used for the listitems | Name of the Itempattern (for example, NotesItem) | yes |

## ItemListLayout

The Items element may define an ItemListLayout that describes the presentation layout of the items.ItemListLayout must define at least one Column element (Col). Each Column may contain at least one Row element (Row) and Each Row element can contain at least one Column (Col) element. In a Tree-Combination of Row and Col elements in the ItemListLayout, the leaf elements (Row or Col) must define these attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| layoutType | Usually references a CSS class. | Any string | no |
| bindingId | Data binding id. Usually the name of the attribute to bind data to. | Name of the binding attribute | yes |

## Bindings

The data and resource bindings available for Items elements depend on the used itempattern.