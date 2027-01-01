---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 447d0d0c6906c692b3f9844e262ee14cceeec332dce1a5e9f305e0f9ff9216c0
title: Currency Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_currency_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_currency_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad35e8280335f8470295bddfafaba19a74f1661d52d5f4749c1621cf672d2455
description: For the managed package runtime, Currency properties are configurable from the Properties panel when you select a Currency element. With the Currency element, enable users to enter a currency amount in an input field in your Omniscript.
products:
  - Omnistudio
release: "264"
---
# Currency Properties (Managed Package)

For the managed package runtime, Currency properties are configurable from the Properties panel when you select a Currency element. With the Currency element, enable users to enter a currency amount in an input field in your Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d332845e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d332845e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Custom Mask</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e52 ">
            <p style="margin-bottom:0;">Overrides the default allowable format.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Format Override: Custom Mask</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e52 ">
            <p style="margin-bottom:0;">Specifies the custom mask that overrides
              the default mask. For example, the mask <kbd>#,###.##</kbd>
              transforms an input of <code>12345.6789</code> into
              <code>12,345.67</code>. For additional pattern
              information, see <a href="https://mottie.github.io/javascript-number-formatter/" target="_blank">JavaScript Number Formatter</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Format Override: Decimal Places</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e52 ">
            <p style="margin-bottom:0;">Specifies how many decimal places to display. For example, enter <kbd>3</kbd> to display 50.201 instead of 50.20.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Minimum Currency Value</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e52 ">
            <p style="margin-bottom:0;">The minimum value that a user can enter.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e46 ">
            <p style="margin-bottom:0;"><strong class="uicontrol">Maximum Currency Value</strong>,</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e52 ">
            <p style="margin-bottom:0;">The maximum value that a user can enter.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Allow Negative Numbers</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e52 ">
            <p style="margin-bottom:0;">Allows users to enter negative values, such as <strong class="uicontrol">-15</strong>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Hide Comma Separators</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e52 ">
            <p style="margin-bottom:0;">Hides commas for values greater than three digits. For example, display 1000 instead of 1,000.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Display Currency Code</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d332845e52 ">
            <p style="margin-bottom:0;">Displays a currency code based on the logged-in user's locale. For example, if the user locale is en-US, the currency code is USD.</p>
          </td>

        </tr>
      </tbody>
    </table>