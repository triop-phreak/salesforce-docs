---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b0041fd7d10468752d927f08967205ee586d88e06a9bc127b6a70616e1db292
title: CockpitList Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpitlist_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpitlist_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 623b8bbeb04f6e5523a560bee32aa9900de553f0cec3ed75dc81a0ce7e49ffbf
description: CockpitList renders dynamic dashboard visit lists, supporting primary single-tap actions alongside traditional row context menus.
products:
  - Consumer Goods
release: "264"
---
# CockpitList Control

CockpitList renders dynamic dashboard visit lists, supporting primary single-tap actions alongside traditional row context menus.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the CockpitList attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the list control. | string | Yes | Uniqueness within contract. |
| variant | UI rendering version. | v2 | No | v2 activates Adaptive UI row styling. |
| dataSource | Data collection binding. | string | Yes | Must evaluate to an item list array. |
| maxListLength | Maximum number of items rendered dynamically before clipping. | integer (1–20) | No | Defaults to 10 items. |

The <PrimaryAction> element is placed directly inside <Items>.

## PrimaryAction Rules (Adaptive, variant="v2" only):

- Availability: Allowed only when variant="v2".
- Quantity: Only one <PrimaryAction> per <CockpitList>.
- Bindings: <Bindings> is required, with at least one Resource or Binding whose target is "Icon" or "Text".
- Events: <Events> is required and must contain exactly one <PrimaryActionPressedEvent>.
- Attributes: Optional attribute showPortraitLabel (true|false, default false). On tablet in portrait orientation, the action shows an icon only unless set to true. On phone, the action always shows an icon only.

Sample XML Code

```
<CockpitList variant="v2" name="Visits" dataSource="ProcessContext::CardVisits_VisitList.Items[]">
  <Items name="Items" itemPattern="CardVisitsItems">
    <PrimaryAction>
      <Bindings>
        <Resource target="Icon" type="Image" id="Directions" defaultImage="Directions" />
        <Resource target="Text" type="Label" id="DirectionsLabelId" defaultLabel="Directions" />
      </Bindings>
      <Events>
        <PrimaryActionPressedEvent event="CardVisits_primaryActionPressed">
          <Params>
            <Param name="pKey" value=".pKey" />
          </Params>
        </PrimaryActionPressedEvent>
      </Events>
    </PrimaryAction>
  </Items>
</CockpitList>
```