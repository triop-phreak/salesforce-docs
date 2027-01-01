---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 381da56f5d98c0a64f0e910ecdabd9bd653deb9af03855dbe787e9a17da245ca
title: RowHeader Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_rowheader_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rowheader_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b790c75a3c9242b6461c1b36b67dc46fe06339159d33c61ee2b2087c70d29ac1
description: The RowHeader component organizes cards into collapsible sections in the Adaptive UI. When placed inside an Area, the framework groups all subsequent CardContainer elements under that section until the next RowHeader or the end of the Area.
products:
  - Consumer Goods
release: "264"
---
# RowHeader Component

The RowHeader component organizes cards into collapsible sections in the Adaptive UI. When placed inside an Area, the framework groups all subsequent CardContainer elements under that section until the next RowHeader or the end of the Area.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Attributes

   
| Attribute | Type | Required? | Description |
| --- | --- | --- | --- |
| name | string | Yes | Unique identifier for the section header. |
| layout | string (grid | floating) | No | Overrides the Area's layout for the cards following this RowHeader, up to the next RowHeader. If not set, uses the value from the Area. |
| columns | string / integer | No | Overrides the Area's columns for cards in this section. Accepts 1 to 5, auto, or a "landscape,portrait" pair (such as 2,1). If not set, uses the value from the Area. |

## Bindings

   
| Target | Type | Required? | Description |
| --- | --- | --- | --- |
| Title | Label / String | No | The text displayed in the section header wrapper. |
| IsCollapsible | Boolean | No | Controls whether the collapse/expand chevron is interactive. |
| CollapseState | Boolean | No | Manages current view state (true indicates collapsed; false indicates expanded). |

## Sample XML

```
<Area areaName="mainArea" areaPattern="Card" columns="3" layout="grid">

  <!-- Grid section: full-width card using colSpan -->
  <CardContainer name="overview" colSpan="3" />

  <!-- Grid section (inherited from Area) -->
  <RowHeader name="kpiSection">
    <Bindings>
      <Resource target="Title" type="Label" id="KpiTitle" defaultLabel="KPIs" />
    </Bindings>
  </RowHeader>
  <CardContainer name="kpi1" />
  <CardContainer name="kpi2" />
  <CardContainer name="kpi3" />

  <!-- Floating section (override) with auto columns -->
  <RowHeader name="detailsSection" layout="floating" columns="auto">
    <Bindings>
      <Resource target="Title" type="Label" id="DetailsTitle" defaultLabel="Details" />
    </Bindings>
  </RowHeader>
  <CardContainer name="salesFolder" />
  <CardContainer name="activityPerformance" />
  <CardContainer name="pictures" />
  <CardContainer name="customerTasks" />

</Area>
```

Sample section layout:

Page layout samples: