---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd035f6a04694f0db9ca65c8ce989b0d7e3a6032ef677a58b2b571b1d6802f6c
title: ButtonGroup Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_buttongroup_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_buttongroup_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2fa33582fdaf1709e76b4a466f7f3fe9bbc60cd1048a17f8da48d6f226b38f5
description: The ButtonGroup control wraps multiple ImageButton controls into a single pill-shaped container. Excess buttons exceeding the defined threshold automatically move into an overflow menu (⋮).
products:
  - Consumer Goods
release: "264"
---
# ButtonGroup Control

The ButtonGroup control wraps multiple ImageButton controls into a single pill-shaped container. Excess buttons exceeding the defined threshold automatically move into an overflow menu (⋮).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the ButtonGroup attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53890e68">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53890e71">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53890e74">Value or Pattern</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53890e77">Required?</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53890e80">Validation</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e68 ">name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e71 ">Identifier of the button group.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e74 ">string</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e77 ">Yes</td>

          <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e80 ">Uniqueness within contract.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e68 ">align</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e71 ">
            <p>Positions the button group on the left or right side of the HeaderLine.</p>
            <p style="margin-bottom:0;">Supported only when ButtonGroup is a direct child of HeaderLine.</p>
          </td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e74 ">left | right</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e77 ">No</td>

          <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d53890e80 ">Default: left. Same behavior as ImageButton.</td>

        </tr>
      </tbody>
    </table>

## ButtonGroup Bindings

The Bindings element supports:

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| MaxVisible | Maximum number of inline buttons to render before sending remaining items to overflow. | Literal integer (0–N) | No |

## Rendering and Overflow Rules

- Renders child buttons inline within a single pill-shaped container separated by visual dividers.
- When visible buttons exceed MaxVisible, the excess buttons move into a three-dot trigger (...) opening a ContextMenu flyout.
- Default (MaxVisible omitted or set to 2): First 2 visible buttons render inline; all remaining visible buttons move to overflow.
- MaxVisible="0": All child buttons are moved into the three-dot overflow menu (only the trigger icon is rendered).
- Total visible MaxVisible: All buttons display inline; no overflow trigger is shown.
- Single Visible Button: Renders automatically as a standalone secondary ImageButton (bypasses the pill container).
- Visibility Handling: Evaluates runtime Visible bindings on child ImageButton elements. Hidden buttons (Visible="false") are omitted from layout and do not count toward MaxVisible.
- Placement Scope: Supported inside <HeaderLine> (counts as 1 control against the 12-control limit) or within <Actions>.
- Legacy Mode: In legacy UI rendering mode, the ButtonGroup renders nothing.

XML Contract Examples

Scenario A: ButtonGroup with Overflow (MaxVisible="2", 3 Child Buttons)

Result: "Add" and "Scan" appear inline; "Export" moves into the three-dot overflow flyout.

```
<ButtonGroup name="SurveyActionsGroup">
  <Bindings>
    <Binding target="MaxVisible" type="Literal" value="2" />
  </Bindings>

  <!-- Button 1 (Inline) -->
  <ImageButton name="AddProductBtn">
    <Bindings>
      <Resource target="Text" type="Label" id="AddLabelId" defaultLabel="Add" />
      <Resource target="Image" type="Image" id="PlusBlueIcon" defaultImage="PlusBlue.svg" />
      <Binding target="Visible" type="Bool" binding="ProcessContext::MainBO.canAddProduct" bindingMode="ONE_WAY" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="addProduct" />
    </Events>
  </ImageButton>

  <!-- Button 2 (Inline) -->
  <ImageButton name="ScanProductBtn">
    <Bindings>
      <Resource target="Text" type="Label" id="ScanLabelId" defaultLabel="Scan" />
      <Resource target="Image" type="Image" id="ScanBlueIcon" defaultImage="ScanBlue18.svg" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="scanProduct" />
    </Events>
  </ImageButton>

  <!-- Button 3 (Moves to three-dot overflow) -->
  <ImageButton name="ExportDataBtn">
    <Bindings>
      <Resource target="Text" type="Label" id="ExportLabelId" defaultLabel="Export" />
      <Resource target="Image" type="Image" id="ExportBlueIcon" defaultImage="ExportBlue.svg" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="exportData" />
    </Events>
  </ImageButton>
</ButtonGroup>
```

Scenario B: ButtonGroup Without Overflow (All Inline)

Result: Both buttons display inline within the pill container; no overflow menu is rendered.

```
<ButtonGroup name="QuickActionsGroup">
  <!-- MaxVisible omitted; defaults to 2 -->
  <ImageButton name="AddActionBtn">
    <Bindings>
      <Resource target="Text" type="Label" id="AddActionId" defaultLabel="Add" />
      <Resource target="Image" type="Image" id="PlusIcon" defaultImage="PlusBlue.svg" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="onAddPressed" />
    </Events>
  </ImageButton>

  <ImageButton name="ScanActionBtn">
    <Bindings>
      <Resource target="Text" type="Label" id="ScanActionId" defaultLabel="Scan" />
      <Resource target="Image" type="Image" id="ScanIcon" defaultImage="ScanBlue18.svg" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="onScanPressed" />
    </Events>
  </ImageButton>
</ButtonGroup>
```

Scenario C: All Buttons in Overflow (MaxVisible="0")

Result: Only the three-dot overflow button is visible on the header; clicking it displays all items in the flyout.

```
<ButtonGroup name="OverflowOnlyActions">
  <Bindings>
    <Binding target="MaxVisible" type="Literal" value="0" />
  </Bindings>

  <ImageButton name="RefreshBtn">
    <Bindings>
      <Resource target="Text" type="Label" id="RefreshId" defaultLabel="Refresh" />
      <Resource target="Image" type="Image" id="RefreshIcon" defaultImage="RefreshBlue.svg" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="onRefresh" />
    </Events>
  </ImageButton>

  <ImageButton name="FilterBtn">
    <Bindings>
      <Resource target="Text" type="Label" id="FilterId" defaultLabel="Filter" />
      <Resource target="Image" type="Image" id="FilterIcon" defaultImage="FilterBlue.svg" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="onFilter" />
    </Events>
  </ImageButton>
</ButtonGroup>
```