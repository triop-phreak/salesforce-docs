---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f5079985e7fae8d375a11dc807a4471a65d5b7dbc082d4973c760151642ec67
title: RadioColorPickGroup Lightning Web Component ReadMe (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_radiocolorpickgroup_lightning_web_component_readme.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_radiocolorpickgroup_lightning_web_component_readme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d1dc227b985fe452c68d606b267806dba45f3ed8e583f745457197790ab7fb9
description: For the managed package runtime, this page contains the RadioColorPickGroup LWC ReadMe as of the Summer '21 release.
products:
  - Omnistudio
release: "264"
---
# RadioColorPickGroup Lightning Web Component ReadMe (Managed Package)

For the managed package runtime, this page contains the RadioColorPickGroup LWC ReadMe as of the Summer '21 release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## RadioColorPickGroup Lightning Web Component

The _RadioColorPickGroup Lightning Web Component_ extends the _RadioImageGroup Lightning Web Component_ adding additional features. The _RadioColorPickGroup Lightning Web Component_ enables users to choose from a list of options by selecting a color item instead of a radio button.

## Available radio-color-pick-group Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157619e71">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157619e77">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157619e83">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157619e89">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157619e95">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e71 ">
              <p style="margin-bottom:0;">control-width</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e77 ">
              <p style="margin-bottom:0;">Width in pixels (Default: auto)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e83 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e89 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e95 ">
              <p style="margin-bottom:0;">Sets the width of radio button image.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e71 ">
              <p style="margin-bottom:0;">control-height</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e77 ">
              <p style="margin-bottom:0;">Height in pixels (Default: auto)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e83 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e89 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e95 ">
              <p style="margin-bottom:0;">Sets the height of radio button image.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e71 ">
              <p style="margin-bottom:0;">is-color-display</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e77 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e83 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e89 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157619e95 ">
              <p style="margin-bottom:0;">To show color pick, set to true.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Available Methods

checkValidity()

Returns the valid attribute value (boolean) on the ValidityState object.

reportValidity()

Displays the error messages and returns false if the input is invalid. If the input is valid, reportValidity() clears displayed error messages and returns true.

setCustomValidity(message)

Displays a custom error message when the textarea value is submitted. Takes the _message_argument. If _message_ is an empty string, the error message is reset.

showHelpMessageIfInvalid()

Displays error messages on invalid fields. An invalid field fails at least one constraint validation and returns false when checkValidity() is called.

focus()

Sets focus on the textarea field.

## Example radio-color-pick-group Component

```
<c-radio-color-pick-group
        class="slds-p-top_small"
        name="radio"
        type="radio"
        options='[ { "label": "White", "value": "#f6f3f0", "selected": false, "name": "White", }, { "label": "Black", "value": "#2f2d36", "selected": false }, { "label": "Blue", "value": "#12476d", "selected": false }, { "label": "Green", "value": "#dbf1d9", "selected": false }, { "label": "(Product) Reb", "value": "#db3c3b", "selected": false } ]'
        control-width="200"
        control-height="100"
        is-color-display = true
></c-radio-color-pick-group>
```

## Example Label Slot Usage

A named slot (name = label) is available in the event a user would like to dynamically insert markup next to the input's label.

```
<c-radio-color-pick-group
        class="slds-p-top_small"
        name="radio"
        type="radio"
        options='[ { "label": "White", "value": "#f6f3f0", "selected": false, "name": "White", }, { "label": "Black", "value": "#2f2d36", "selected": false }, { "label": "Blue", "value": "#12476d", "selected": false }, { "label": "Green", "value": "#dbf1d9", "selected": false }, { "label": "(Product) Reb", "value": "#db3c3b", "selected": false } ]'
        control-width="200"
        control-height="100"
        is-color-display = true
    >
  <span slot="label">Additional markup is inserted here</span>
</c-radio-color-pick-group>
```