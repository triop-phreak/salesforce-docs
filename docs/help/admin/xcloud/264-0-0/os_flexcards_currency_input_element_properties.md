---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1b00be7ee0d011bebd339dcd5eb84b3738ffb27b525f841197f11ab0d097e2b
title: Flexcards Currency Input Element Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_currency_input_element_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_currency_input_element_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23e18600ced938b8fd62eb896f9a9a72aa443431cf02029668f09b2eed5c5e5c
description: For the managed package runtime, Currency Input element properties are configurable in the Properties panel when you select a Currency element in the Flexcard Designer. Enable users to enter a currency amount based on the locale (location and language) and currency type you specify.
products:
  - Omnistudio
release: "264"
---
# Flexcards Currency Input Element Properties (Managed Package)

For the managed package runtime, Currency Input element properties are configurable in the Properties panel when you select a Currency element in the Flexcard Designer. Enable users to enter a currency amount based on the locale (location and language) and currency type you specify.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Add a Currency Input Element to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_currency_input_element_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add a Currency Input element on a Flexcard to enable users to enter a currency amount based on the locale and currency type you specify. From the Properties panel, configure properties and custom attributes, add an action, and add conditions.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195787e56">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e56 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195787e89">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195787e95">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195787e101">
              <p style="margin-bottom:0;">Reference</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Currency Code</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Update the type of currency. The default value is based on the logged-in
                user's locale settings, such as <kbd>USD</kbd> for the US
                Dollar.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Custom Attributes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Configure additional properties available to the Input element. See the
                related base LWC ReadMe for information about a specific attribute.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_input_lightning_web_component_readme.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, this page contains an Input LWC ReadMe for each Vlocity release.">Input Lightning Web Component ReadMe (Managed Package)</a> when type = currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Default Value</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Select the default value from a list of data merge fields, or enter plain
                text.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Field Binding</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Bind the value of the input element to an existing or new data field.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Field Label</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Enter the label that appears next to the element.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Help Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Enter helpful text about the purpose of the input field. Adds an info
                icon (i) next to the element's label, which when hovered over displays
                the text.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Locale</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Update the locale for the currency. The default value is based on the
                logged-in user's locale settings, such as <kbd>en-US</kbd>
                for English in the United States.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Placeholder</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Enter temporary text that displays inside the input field and suggests to
                the user what to enter.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Read-only</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Disable the ability to modify the input values.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e89 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e95 ">
              <p style="margin-bottom:0;">Make field required.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d195787e101 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
        </tbody>
      </table>