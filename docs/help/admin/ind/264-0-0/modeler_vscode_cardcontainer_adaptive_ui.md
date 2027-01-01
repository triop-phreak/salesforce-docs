---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3803dbecf0ffebfe78d28f57dd0afe3ee6def52f723b622831c054e812d03c3
title: CardContainer Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cardcontainer_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cardcontainer_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6690a0863e7fcf3fbff142baca8f0df22378458df1add041e7803254f3534d81
description: The CardContainer encapsulates UI elements such as action bars, link bars, events, and UI plug-ins—in the Consumer Goods offline mobile app in the Adaptive UI. Existing <CardContainer> configurations render automatically in the updated UX style without contract changes.
products:
  - Consumer Goods
release: "264"
---
# CardContainer Control

The CardContainer encapsulates UI elements such as action bars, link bars, events, and UI plug-ins—in the Consumer Goods offline mobile app in the Adaptive UI. Existing <CardContainer> configurations render automatically in the updated UX style without contract changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Area Configuration

Use the Area pattern card type to define the overall container placement, sizing, and grid density.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Area Attributes">
        <caption>Area Attributes</caption>
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42959e76">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42959e79">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42959e82">Default</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42959e85">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42959e88">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e76 ">areaName</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e79 ">string</td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e82 ">—</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e85 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e88 ">Unique identifier for the layout area.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e76 ">columns</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e79 ">string / integer</td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e82 ">Device-dependent (auto)</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e85 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e88 ">
              <p>Defines the column count for tablets:</p>
              <ul>
                <li>Accepts auto, an integer from 1 to 5, or a landscape,portrait pair (such as "2,1").</li>
                <li>A single value applies to both orientations.</li>
                <li>auto or an invalid value falls back to the dynamic, width-based count.</li>
                <li>Ignored on the phone, where the area always displays a single column.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e76 ">layout</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e79 ">string</td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e82 ">—</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e85 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42959e88 ">Defines the layout structure or rendering mode for the area container.</td>

          </tr>
        </tbody>
      </table>

```
<Area areaName="CardArea" columns="4">
  <RowHeader name="Section1" />
  <CardContainer name="Card1" mode="editable" />
  <CardContainer name="Card2" mode="editable" />
</Area>
```

## CardContainer Configuration

Attributes     
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the container. | string | Yes | Must be unique within contract. |
| mode | Enables real-time form editing without full page reloads. | editable | No | If set to editable, bypasses standard container load attributes. |
| height | Determines if height is fixed (375px) or expands dynamically with content. | fixed | dynamic | No | Defaults to fixed. |
| colSpan | Number of layout grid columns the card stretches across. | integer (1–5) | No | Defaults to 1. Clamped to parent column count. |
| showCardContainerHeader | Toggles visibility of the top header title wrapper. | true | false | No | Defaults to true. |

## CardContainer Bindings

The Bindings element within CardContainer supports the following target:

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| Title | Sets the title text displayed in the card header. | Label | No |

## Sample XML

```
<CardContainer name="CardVisitSummary" mode="editable" height="dynamic" colSpan="2">
  <Bindings>
    <Resource target="Title" type="Label" id="CallInformation" defaultLabel="Visit Summary" />
  </Bindings>
  <GroupElement name="CallInfoGroup" layout="compact">
    <!-- Nested controls -->
  </GroupElement>
</CardContainer>
```

Col span

- **[RowHeader Component](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rowheader_adaptive_ui.htm&release=264.0.0&type=5)**  
    The RowHeader component organizes cards into collapsible sections in the Adaptive UI. When placed inside an Area, the framework groups all subsequent CardContainer elements under that section until the next RowHeader or the end of the Area.