---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51b18a7054a2da72d78100d5b9159705ae4ae531b44970a1b1e2dc36c9fb3061
title: AreaHeader Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_areaheader_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_areaheader_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec50401ebd85940e67ed6c233f82803f2b8133e1cebf3e1be23bcbfcd56bb996
description: An AreaHeader control is an Adaptive UI header strip positioned at the top of detail content areas (such as the Customer Tasks detail pane). It provides a standardized top-level header row featuring a bold title label on the far left and right-aligned contextual primary action buttons directly above the form fields.
products:
  - Consumer Goods
release: "264"
---
# AreaHeader Control

An AreaHeader control is an Adaptive UI header strip positioned at the top of detail content areas (such as the Customer Tasks detail pane). It provides a standardized top-level header row featuring a bold title label on the far left and right-aligned contextual primary action buttons directly above the form fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## AreaHeader Attributes

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Optional identifier of the control within the UI contract. | string | No | Optional identifier; uniqueness is not required. |

## Supported Bindings and Resources

The <Bindings> container defines the localized text elements rendered by the header.

    
| Target | Description | Element Type | Data Type | Required? |
| --- | --- | --- | --- | --- |
| Title | Primary headline or section label. | <Resource> or <Binding> | Label / Text | No |

## Child Elements

AreaHeader supports direct child action elements alongside <Bindings>:

- <Bindings>: Contains the optional Title label target.
- <ImageButton> (0..n): Individual icon-based buttons for direct actions.
- <ButtonGroup> (0..n): Groups of related buttons.