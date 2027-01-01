---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3077dd0b3ad8c99867fd1e228a4e55e43c4bc98030e81902fc8b2d534bfb2428
title: GuidedFlow Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_guidedflow_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_guidedflow_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9db428344bff1a8d055d6d3fafc9967b9345aadba5c0112b9b65eb1d89d32325
description: The GuidedFlow component is a general-purpose, data-driven horizontal step indicator rendered inside the PageHeader of the Adaptive UI. It provides the user with persistent, at-a-glance context of their position in a multi-step workflow and lets them jump directly between steps with a single tap.
products:
  - Consumer Goods
release: "264"
---
# GuidedFlow Component

The GuidedFlow component is a general-purpose, data-driven horizontal step indicator rendered inside the PageHeader of the Adaptive UI. It provides the user with persistent, at-a-glance context of their position in a multi-step workflow and lets them jump directly between steps with a single tap.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Visit map with filters and store locations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/4_guidedflow_2.png)

## Attributes

The table lists the GuidedFlow attributes:

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| dataSource | Binding path to the list of step items. | string | Yes | Must conform to DatasourceAttributeType and resolve to a valid list source. |

## Bindings

The table lists the target bindings supported by GuidedFlow:

    
| Target | Description | Type | Required? | Default Fallback |
| --- | --- | --- | --- | --- |
| Text | Step label text (rendered as localized string). | Text | Yes | "Text" property name |
| Image | Step icon resource (SVG or raster). | Image | No | "Image" property name |
| Active | Highlights the current active step pill. | Bool | No | First item (index 0) |

## Events

- `<ItemSelectedEvent>`: Mandatory event declaration for handling step selection. When a step is tapped, it fires an event with item-level parameters (such as id), allowing the process flow to route to the target activity.

Sample XML Code

```
<PageHeader>
  <Bindings>
    <Binding target="title" binding="ProcessContext::SomeBO.title" />
  </Bindings>
  <GuidedFlow dataSource="ProcessContext::StepList.Items[]">
    <Bindings>
      <Binding target="Text" type="Text" binding=".text" bindingMode="ONE_WAY" />
      <Binding target="Image" type="Image" binding=".image" bindingMode="ONE_WAY" />
      <Binding target="Active" type="Bool" binding=".isActive" bindingMode="ONE_WAY" />
    </Bindings>
    <Events>
      <ItemSelectedEvent event="stepSelected">
        <Params>
          <Param name="id" value=".id" />
        </Params>
      </ItemSelectedEvent>
    </Events>
  </GuidedFlow>
</PageHeader>
```