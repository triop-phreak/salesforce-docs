---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ba663d160bf404ae1008b6b580fd83ac5a14b6e9faadbd8cb5c065c1c806ed6
title: ImageButton Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_imagebutton_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_imagebutton_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 680ca06719fb9e2b7674e4c887b77bdacd6c2b859b48a3d7497427c2d5554d27
description: ImageButton is the primary action trigger in Adaptive UI. It features a pill-shaped layout with support for single-color monochrome SVG icons, localized text, and semantic color variants.
products:
  - Consumer Goods
release: "264"
---
# ImageButton Control

ImageButton is the primary action trigger in Adaptive UI. It features a pill-shaped layout with support for single-color monochrome SVG icons, localized text, and semantic color variants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Attributes

The table lists the ImageButton attributes.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65872e73">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65872e76">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65872e79">Value or Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65872e82">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65872e85">Validation / Behavior</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e73 ">name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e76 ">Identifier of the control.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e79 ">string</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e82 ">Yes</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e85 ">Uniqueness within contract.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e73 ">variant</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e76 ">Semantic color and styling.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e79 ">primary | secondary | tertiary | primary-destructive | secondary-destructive</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e82 ">No</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e85 ">Defaults to primary.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e73 ">iconPosition</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e76 ">Positioning of the SVG icon relative to the text label.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e79 ">left | right | both</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e82 ">No</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e85 ">Defaults to left.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e73 ">showPortraitLabel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e76 ">Controls label visibility for tablet devices in portrait orientation.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e79 ">boolean (true | false)</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e82 ">No</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e85 ">
              <ul>
                <li>Supported only in Adaptive UI (schemaVersion 2.0).</li>
                <li>Applies to tablet in portrait only; false displays the icon only, otherwise the label is displayed.</li>
                <li>Has no effect in landscape or on phone.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e73 ">showPhoneLabel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e76 ">Controls label visibility on phone devices.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e79 ">boolean (true | false)</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e82 ">No</td>

            <td data-label="Validation / Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d65872e85 ">
              <ul>
                <li>Supported only in Adaptive UI (schemaVersion 2.0).</li>
                <li>Applies to phone only. By default, a button with both an icon and a label renders the icon only on the phone; setting this to true retains the label.</li>
                <li>Has no effect on tablets.</li>
                <li>Not allowed on an ImageButton inside a LinkBar or ActionBar, where the label is always displayed.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## ImageButton Bindings

The Bindings element consists of Resource or Binding nodes:

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| Text | Localized label displayed on the button. | Label | No (Icon-only if omitted) |
| Image | SVG image resource path bound to the button icon. | Image | FWImage | No |

Sample XML Code

```
<ImageButton name="CalendarLink" variant="tertiary" iconPosition="left">
  <Bindings>
    <Resource target="Text" type="Label" id="ShowCalendarLink" defaultLabel="Calendar View" bindingMode="ONE_WAY" />
    <Resource target="Image" type="FWImage" id="event.svg" defaultImage="Calendar_HB" />
  </Bindings>
  <Events>
    <ButtonPressedEvent event="CardVisits_showCallCalendar" />
  </Events>
</ImageButton>
```