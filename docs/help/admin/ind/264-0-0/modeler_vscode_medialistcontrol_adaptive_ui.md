---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12f1f597e1659abb2f4002d8b55eafab3b2c76d0f6c66cfd19defdb2a1d35428
title: MediaListControl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_medialistcontrol_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_medialistcontrol_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfb4a6484dd0a7d7f0127030686ff14c7601dad63c502408ab4764c14e303650
description: The MediaListControl displays categorized galleries for images, videos, and documents bound to a media collection. It automatically groups media into collapsible sections with item counts and thumbnail grids.
products:
  - Consumer Goods
release: "264"
---
# MediaListControl

The MediaListControl displays categorized galleries for images, videos, and documents bound to a media collection. It automatically groups media into collapsible sections with item counts and thumbnail grids.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the MediaListControl attributes.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36028e68">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36028e71">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36028e74">Value or Pattern</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36028e77">Required?</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36028e80">Validation / Behavior</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e68 ">name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e71 ">Identifier of the control.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e74 ">string</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e77 ">Yes</td>

          <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e80 ">Uniqueness within contract.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e68 ">dataSource</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e71 ">Binding path to the list of media items.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e74 ">string</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e77 ">Yes</td>

          <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e80 ">Must resolve to a valid list source.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e68 ">showCategoryHeader</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e71 ">Controls the visibility of category header rows (Documents / Images / Videos).</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e74 ">boolean (true | false)</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e77 ">No</td>

          <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d36028e80 ">
            <ul>
              <li>Adaptive UI only (tablet and phone).</li>
              <li>Defaults to true.</li>
              <li>Set to false to hide the collapsible section header rows; when hidden, every category's content remains always visible.</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## MediaListControl Bindings

The Bindings element consists of the Resource and Binding elements. The table lists the targets that are supported for the Resource and Binding elements in the MediaListControl element.

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| MediaPath | Defines the resource path to the media file. | string (Text) | Yes |
| Type | Defines the MIME type or category of the media. | string (Text) | Yes |

## Events

- <MediaItemTappedEvent>: Optional event declaration. When declared, tapping a media item navigates to a dedicated viewer contract page instead of launching the default fullscreen modal.

Sample XML Code

```
<MediaListControl name="Photos" dataSource="ProcessContext::MainBO.loPictures.Items[]">
  <Bindings>
    <Binding target="MediaPath" type="Text" binding=".attachmentBlob" bindingMode="ONE_WAY" />
    <Binding target="Type" type="Text" binding=".fileType" bindingMode="ONE_WAY" />
  </Bindings>
  <Events>
    <MediaItemTappedEvent event="navigateToViewer">
      <Params>
        <Param name="pKey" value=".pKey" />
      </Params>
    </MediaItemTappedEvent>
  </Events>
</MediaListControl>
```