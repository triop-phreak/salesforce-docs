---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 973db2c7dec2ffd85732ceaa53bf2e7f985da14117ffa5f40403d39d8b2071f1
title: Omniscript Input Elements (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_input_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_input_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9545bbed74a15df93b5f4dfe92d9a9a84d00716ec3b6e74bc9d4a122275e84e
description: For the managed package runtime, this page contains a table explaining the available Omniscript elements listed under the Inputs section. Lightning Player and Newport Player templates are available for all Input components.
products:
  - Omnistudio
release: "264"
---
# Omniscript Input Elements (Managed Package)

For the managed package runtime, this page contains a table explaining the available Omniscript elements listed under the Inputs section. Lightning Player and Newport Player templates are available for all Input components.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download the component HTML Templates, see [Omniscript Component Definitions](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_element_reference.htm&release=264.0.0&type=5 "For the managed package runtime, this guide contains explanations of the different elements that can be added to an Omniscript, such as Omnistudio Data Mapper actions. Each element uses an extendable Lightning web component or customizable HTML template. There are separate templates used for Lightning Player and Classic Player. Classic Player is no longer supported, however, Classic templates for Summer 17 and v15 are still available.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245245e63">
            <p style="margin-bottom:0;">Element Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245245e69">
            <p style="margin-bottom:0;">Element Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245245e75">
            <p style="margin-bottom:0;">Template</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245245e81">
            <p style="margin-bottom:0;">Example Image</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Checkbox</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">Checkbox is a boolean input control. It returns true or false to the Data
              JSON.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcCheckbox.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcCheckbox.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Checkbox:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_checkbox.png" alt="image"></div>
            <p>Newport Checkbox:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_checkbox.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Currency</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p>The Currency element records a currency amount on a single line. To
              configure the currency symbol displayed in the Omniscript, you have the
              following options:</p>
            <ul>
              <li>
                <p>In single currency Salesforce orgs, the Currency Code is set to the
                  org currency by default. No configuration is necessary.</p>
              </li>

              <li>
                <p>In multi-currency Salesforce orgs, the Currency Code changes to a
                  current user's currency code by default. No configuration is
                  necessary. For information on configuring multiple currencies, see
                  <a href="https://help.salesforce.com/articleView?id=admin_currency.htm&amp;language=en_US" target="_blank">Manage Multiple
                    Currencies</a>.
                </p>
              </li>

              <li>
                <p>Override the currency code with a default value. In the Script
                  Configuration, set the Currency Code field to a <a href="https://help.salesforce.com/articleView?id=admin_supported_currencies.htm&amp;language=en_US" target="_blank"> supported currency code.</a>
                </p>
              </li>

              <li>
                <p>In the URL that launches the script, set the OmniScriptCurrencyCode
                  parameter. For example: &amp;OmniScriptCurrencyCode=JPY</p>
              </li>

              <li>
                <p>(Exclusive to LWC Omniscripts) Display the Currency Code by checking
                  the <strong class="uicontrol">Display Currency Code</strong> checkbox on the
                  Currency element.</p>
              </li>

              <li>
                <p>In a VisualForce page that displays an Omniscript, by setting the
                  strOmniScriptCurrencyCode to a currency code.</p>
              </li>

            </ul>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/setcurrency.png" alt="image"></div>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcCurrency.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcCurrency.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Currency:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_currency.png" alt="image"></div>
            <p>Newport Currency:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_currency.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Custom LWC</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">Exclusive to LWC Omniscripts, add a custom LWC to an Omniscript using the
              Custom LWC element. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_custom_lwc_element.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, add a custom Lightning web component that does not extend an Omniscript element component to an Omniscript using the Custom LWC element.">Custom LWC Element (Managed Package)</a>.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Date</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Date element is used for input fields that should contain a date. The
              Date Type can be set to either String or Date for a Date element. Setting
              the Date Type to String results in the use of the Absolute Date. The model
              date format, can be set in the element's configuration. The default is
              yyyy-MM-dd.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcDate.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcDate.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Date:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_date.png" alt="image"></div>
            <p>Newport Date:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_date.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Date/Time</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Date element is used for input fields that should contain a date and
              time. Displays two fields. The timezone property provides the option of
              setting the timezone to either the User object's time or the browser's local
              time.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcDatetime-local.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcDatetime-local.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Date/Time:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_date_time.png" alt="image"></div>
            <p>Newport Date/Time:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_date_time.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Disclosure</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">Displays Disclosure text and has a checkbox for user to select whether or
              not they agree with the disclosure.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcDisclosure.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcDisclosure.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Disclosure:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_disclosure.png" alt="image"></div>
            <p>Newport Disclosure:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_disclosure.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Email</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Email element is used for input fields that should contain an e-mail
              address.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcEmail.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcEmail.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Email:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_email.png" alt="image"></div>
            <p>Newport Email:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_email.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">File</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The File element allows the user to upload a file from their computer so
              that it is accessible by Omniscript.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcFile.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcFile.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning File:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_file.png" alt="image"></div>
            <p>Newport File:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_file.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Filter</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Filter element must be added to a Filter Block. Filters allow a user to
              filter items in an Omniscript, either as select or multi-select.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcFilterItemSelect.html</p>
            <p>omniLightning-vlcFilterItemMSelect.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p>omniNewport-vlcFilterItemSelect.html</p>
            <p style="margin-bottom:0;">omniNewport-vlcFilterItemMSelect.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Image</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Image element defines an image in Omniscript.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcImage.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcImage.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Image:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_image.png" alt="image"></div>
            <p>Newport Image:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_image.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Lookup</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Lookup element calls the Omnistudio Data Mapper Output service to query
              SFDC tables and populate the element with the results of the query.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcLookup.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcLookup.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Lookup:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_lookup.png" alt="image"></div>
            <p>Newport Lookup:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_lookup.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Multi-select</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">When a value is selected, the language-independent "Value" in the Data JSON
              is populated.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcMulti-select.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcMulti-select.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Multi-select:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_multi_select.png" alt="image"></div>
            <p>Newport Multi-select:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_multi_select.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Number</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">A numeric input field.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcNumber.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcNumber.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Number:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_number.png" alt="image"></div>
            <p>Newport Number:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_number.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Password</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Password element is a password field.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcPassword.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcPassword.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Password:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_password.png" alt="image"></div>
            <p>Newport Password:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_password.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Radio</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">Radio buttons let a user select one of a limited number of options. Options
              are displayed in a vertical list.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcRadio.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcRadio.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Radio Display Mode Options:</p>
            <p>Horizontal:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_radio_horizontal.png" alt="image"></div>
            <p>Image:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_radio_image.png" alt="image"></div>
            <p>Vertical:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_radio_vertical.png" alt="image"></div>
            <p>Newport Radio Display Mode Options:</p>
            <p>Horizontal:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_radio_horizontal.png" alt="image"></div>
            <p>Image:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_radio_image.png" alt="image"></div>
            <p>Segment:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_radio_segment.png" alt="image"></div>
            <p>Vertical:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_radio_vertical.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Range</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Range element is used for input fields that should contain a value
              within a range.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcRange.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcRange.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Range:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_range.png" alt="image"></div>
            <p>Newport Range:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_range.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Select</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">Displays a dropdown menu of values. When a value is selected, the
              language-independent "value" is populated in the Data JSON.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcSelect.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcSelect.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Select:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_select.png" alt="image"></div>
            <p>Lightning Select Dropdown:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_select_click.png" alt="image"></div>
            <p>Newport Select:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_select.png" alt="image"></div>
            <p>Newport Select Dropdown:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_select_click.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Signature</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Signature element collects a signature during an Omniscript. This field
              can be made required.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcSignature.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcSignature.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Signature:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_signature.png" alt="image"></div>
            <p>Newport Signature:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_signature.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Telephone</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Telephone element is used for input fields that should contain a
              telephone number.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcTel.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcTel.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Telephone:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_telephone.png" alt="image"></div>
            <p>Newport Telephone:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_telephone.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Text</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Text element is a one-line text input field.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcText.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcText.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Text:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_text.png" alt="image"></div>
            <p>Newport Text:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_text.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Text Area</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Text Area element is a multiple-line text input field.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcTextarea.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcTextarea.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning TextArea:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_text_area.png" alt="image"></div>
            <p>Newport TextArea:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_text_area.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">Time</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The Time element allows users to input a time into the field.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcTime.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcTime.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning Time:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_time.png" alt="image"></div>
            <p>Newport Time:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_time.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e63 ">
            <p style="margin-bottom:0;">URL</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e69 ">
            <p style="margin-bottom:0;">The URL element is used for input fields that should contain a URL
              address.</p>
          </td>

          <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e75 ">
            <p><strong class="uicontrol">Lightning</strong>:</p>
            <p>omniLightning-vlcURL.html</p>
            <p><strong class="uicontrol">Newport</strong>:</p>
            <p style="margin-bottom:0;">omniNewport-vlcURL.html</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d245245e81 ">
            <p>Lightning URL:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lightning_url.png" alt="image"></div>
            <p>Newport URL:</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newport_url.png" alt="image"></div>
          </td>

        </tr>
      </tbody>
    </table>

- **[Custom Lightning Web Component Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_lightning_web_component_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, custom Lightning Web Component element properties are configurable from the Properties panel when you select the element. With the Custom Lightning Web Component element, embed a custom Lightning web component into your Omniscript.
- **[Omniscripts Checkbox Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_checkbox_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to select a checkbox by adding the Checkbox element to your Omniscript. For example, map the user's yes/no answer to a true/false field in a record.
- **[Omniscripts Currency Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_currency_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to enter a currency amount by adding the Currency element to your Omniscript. Update default format options such as the number of decimal places to display, minimum and maximum currency value, and more.
- **[Omniscripts Date/Time Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_date_time_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to select a date from a date picker and a time from a list by adding the Date/Time element to your Omniscript. Set the minimum and maximum dates, and the date and time formats.
- **[Omniscripts Date Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_date_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to select a date from a date picker by adding a Date element to your Omniscript. Set the minimum and maximum dates and the date format.
- **[Omniscripts Disclosure Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_disclosure_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to agree to a disclosure statement by adding a Disclosure element to your Omniscript. Enter the copy in a rich text editor.
- **[Omniscripts Email Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_email_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to enter an email address by adding the Email element to your Omniscript. Update the default allowable format with Validation Options.
- **[Omniscripts Multi-Select Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_multi_select_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to select from multiple items by adding the Multi-select element to your Omniscript. Display options vertically, horizontally, or as an image.
- **[Omniscripts Number Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_number_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to enter a number by adding the Number element to your Omniscript. Limit what the user can enter by setting a mask.
- **[Omniscripts Password Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_password_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to enter a password by adding the Password element to your Omniscript. Set the minimum and maximum lengths of the password.
- **[Omniscripts Radio Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_radio_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to select one from multiple items by adding the Radio element to your Omniscript. Display options vertically, horizontally, as an image, or styled based on the Newport Design System.
- **[Omniscripts Range Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_range_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enables users to select a number from a specified range by adding the Range element to your Omniscript. Specify the increment values and use both dynamic and static values to define the minimum and maximum values for the range.
- **[Omniscripts Select Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_select_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to select from a dropdown by adding a Select element to your Omniscript. Users can enter text to filter the options. Omnistudio pulls the options from an Apex class and method or from a Salesforce object.
- **[Omniscripts Telephone Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_telephone_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to enter a phone number by adding a Telephone element to your Omniscript. Limit the length and format of the number the user can enter.
- **[Omniscripts Text Area Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_text_area_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to enter multiple lines of text by adding a Text Area element to your Omniscript. Limit the number of characters the user can enter.
- **[Omniscripts Text Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_text_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to enter a line of text by adding the Text element to your Omniscript. Limit the length of the text using minimum and maximum values and set allowable information using the mask property.
- **[Omniscripts Time Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_time_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to select from a list of times by adding the Time element to your Omniscript. Format the display and set the time intervals.
- **[Omniscripts URL Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_url_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to enter a website address by adding the URL element to your Omniscript. For example, a user can enter https://salesforce.com, or https://www.salesforce.com, and so on.