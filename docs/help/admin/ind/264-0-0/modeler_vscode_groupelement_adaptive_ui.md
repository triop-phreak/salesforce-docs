---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5e7ff9b4527d6580e8487bb537f73ed29e38ea8f55aa448ffd07e8dc72a491e
title: GroupElement Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_groupelement_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupelement_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e031bcfae7aa7068f8f9ed4424577fd660ed205c8c605e2cee3e3d948140151
description: The GroupElement organizes individual form fields and input controls into structured visual groups. It supports compact read-only presentation, stacked editable layouts, and high-density two-column grids.
products:
  - Consumer Goods
release: "264"
---
# GroupElement Control

The GroupElement organizes individual form fields and input controls into structured visual groups. It supports compact read-only presentation, stacked editable layouts, and high-density two-column grids.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the GroupElement attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the group. | string | Yes | Uniqueness within contract. |
| layout | Presentation format for contained form elements. | compact | stacked | display | No | Defaults to compact under schema v2. Validated against schema enum. |
| columns | Column grid density inside the group container. Accepts a single value or a comma-separated list of up to three values (each 1, 2, or auto), one per device in this order: tablet landscape, tablet portrait, phone (for example, columns="2,1,1" gives 2 columns on tablet landscape and 1 on tablet portrait and phone). If fewer values are specified, the last value applies to the remaining device types. | 1 | 2 | auto or comma-separated list (for example, "2,1,1") | No | Enforced by schema. |

## GroupElement Bindings

The Bindings element supports:

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| Title | Renders a section header above the form group. | Label or fixed string | No |

Sample XML Code

```
<GroupElement name="GroupReadOnlyInfo" layout="compact">
  <Bindings>
    <Resource target="Title" type="Label" id="CustomerDetails" defaultLabel="Customer Details" />
  </Bindings>
  <InputArea name="CustomerName">
  <Bindings>
    <Binding target="Value" binding="ProcessContext::customerName" bindingMode="ONE_WAY" />
    <Resource target="Label" type="Label" id="CustomerNameLabel" defaultLabel="Customer Name" />
  </Bindings>
</InputArea>

</GroupElement>
```