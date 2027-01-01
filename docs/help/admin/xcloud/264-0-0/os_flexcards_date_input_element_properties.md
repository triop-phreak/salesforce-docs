---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a52542b97cb864847ce71ce9cc583d87ee772cf9c573275f44351be370729f6
title: Flexcards Date Input Element Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_date_input_element_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_date_input_element_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7c73016d5e7a2e155d788badab2c04fc6c581ac030e0eac88c6b755d42d2b12
description: For the managed package runtime, Date Input element properties are configurable in the Properties panel when you select a Date element in the Flexcard Designer. Enable users to select a formatted date from a calendar widget.
products:
  - Omnistudio
release: "264"
---
# Flexcards Date Input Element Properties (Managed Package)

For the managed package runtime, Date Input element properties are configurable in the Properties panel when you select a Date element in the Flexcard Designer. Enable users to select a formatted date from a calendar widget.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Add a Date Input Element to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_date_input_element_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add a Date Input element on a Flexcard to enable users to select a formatted date from a calendar widget. From the Properties panel, configure properties and custom attributes, add an action, and add conditions.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116129e56">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e56 ">
              <p style="margin-bottom:0;">Available beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116129e89">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116129e95">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116129e101">
              <p style="margin-bottom:0;">Reference</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Custom Attributes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Configure additional properties available to the Input element. See the
                related base LWC ReadMe for information about a specific attribute.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Date Format</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Update the date's format. Default is <kbd>MM-dd-yyyy</kbd>,
                which displays as <code>12-03-2021</code>. See
                date-fns.org for format options.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">
                <a href="https://date-fns.org/v2.0.0-alpha.31/docs/format" target="_blank">date-fns format</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Default Value</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Select the default value from a list of data merge fields, or enter plain
                text. Enter a default value in the format specified in <strong class="uicontrol">Date
                  Format</strong>.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Field Binding</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Bind the value of the input element to an existing or new data field.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Field Label</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Enter the label that appears next to the element.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Help Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Enter helpful text about the purpose of the input field. Adds an info
                icon (i) next to the element's label, which when hovered over displays
                the text.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Maximum Date</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Limit the user to select a date up to a specific date. Select a date in
                the past or future in the format specified in <strong class="uicontrol">Date
                  Format</strong>. </p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Minimum Date</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Limit the user to select from a date starting on a specific date. Select
                a date in the past or future in the format specified in <strong class="uicontrol">Date
                  Format</strong>. </p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Placeholder</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Enter temporary text that displays inside the input field and which
                suggest to the user what to enter for the date.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Read-only</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Disable the ability to modify the input values.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e89 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e95 ">
              <p style="margin-bottom:0;">Make field required.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d116129e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
        </tbody>
      </table>