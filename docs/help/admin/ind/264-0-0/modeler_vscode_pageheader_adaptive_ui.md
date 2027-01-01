---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f5693c0fc052eb9901aa124265580ce6c230e8b693420717a2f77634368ff3
title: PageHeader Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_pageheader_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pageheader_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43afa4bd32f8c0677d1da83c5fe62939fdbf6554a1524b5430559587d20d4e7f
description: The PageHeader is the primary navigational and status bar in the Consumer Goods Cloud offline mobile app. It displays page titles, navigation triggers (burger menu or back button), a global sync button, the Agentforce button, and header-level dropdowns or guided flows to streamline app navigation and execution.
products:
  - Consumer Goods
release: "264"
---
# PageHeader Component

The PageHeader is the primary navigational and status bar in the Consumer Goods Cloud offline mobile app. It displays page titles, navigation triggers (burger menu or back button), a global sync button, the Agentforce button, and header-level dropdowns or guided flows to streamline app navigation and execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Component Specifications and Visual Elements

 
| Visual Token / Property | Description |
| --- | --- |
| Toolbar Styling | Fill color, transparency, gradient, border color, and border transparency |
| Icon and Label Styling | Icon color, label color, and font label color settings |
| Toolbar Background | Background color and transparency |
| Toolbar Separator | Separator line color and transparency |

## Available Icons and Assets

 
| Asset Name | Description |
| --- | --- |
| Icon\_Hamburger.svg | Opens the main navigation panel in the mobile app |
| Icon\_Hamburger-reverse.svg | Closes the navigation panel in the mobile app |
| Icon\_Back.svg | Navigates back to the previous screen |
| ArrowsSynch.svg | Static sync indicator image prior to sync animation |
| Loading.gif | Animated indicator displayed while synchronization is in progress |
| Icon\_Overflow.svg | Expands header context menus and options |

## Attributes and Child Elements

Attributes     
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| syncButton | Toggles visibility of the global Sync button in the header | true | false | No | Defaults to false |

Child Elements

- `<Bindings>`: Maps dynamic page title labels (target="title").
- `<Dropdown>`: Right-aligned dropdown control (maximum 1 per PageHeader).
- `<GuidedFlow>`: Guided step navigation bar for structured visit execution.
- `<HeaderLine>`: Maximum 1 per PageHeader. Requires schemaVersion 2.0 or later.
- `<Banner>`: Maximum 1 per PageHeader. Requires schemaVersion 2.0 or later.
- `<NavigationMenuContainer>`: Container for navigation menu items. Requires schemaVersion 2.0 or later.

Sample XML Code

```
<PageHeader syncButton="true">
  <Bindings>
    <Binding target="title" binding="ProcessContext::SomeBO.title" />
  </Bindings>
 <Dropdown name="UserPicker" dataSource="ProcessContext::Users.Items[]">
  <Bindings>…Label…</Bindings>
  <Items>
    <Bindings>
      <Binding target="ItemText" type="Text" binding=".displayValue"/>
      <Binding target="IsSelected" type="Bool" binding=".isSelected" bindingMode="TWO_WAY"/>
    </Bindings>
  </Items>
  <Events>…</Events>
</Dropdown>

</PageHeader>
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note A Dropdown directly under PageHeader needs schemaVersion 2.0.