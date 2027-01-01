---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f4b7721981b3fa430ab020f02c26d9ec68903350237cf0121d5e89de96e2211
title: Range Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_range_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_range_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e62e7491881bed2189f4ae6e1ab74aadad5c630c63bcae4ae69d30c1cf817178
description: For the managed package runtime, Range properties are configurable from the Properties panel when you select a Range element. With the Range element, enable users to enter an email address in your Omniscript.
products:
  - Omnistudio
release: "264"
---
# Range Properties (Managed Package)

For the managed package runtime, Range properties are configurable from the Properties panel when you select a Range element. With the Range element, enable users to enter an email address in your Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168565e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168565e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168565e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Step</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168565e52 ">
            <p style="margin-bottom:0;">Specifies the increment value of the input range. For example, enter <kbd>2</kbd> so the user can select 2, 4, 6, 8, and 10 from a range of 2 to 10.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168565e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Minimum Value</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168565e52 ">
            <p style="margin-bottom:0;">Sets the lowest selectable number in the range. Accepts dynamic and static values. For example, to enter the value of an element whose name is <kbd>Number1</kbd>, enter the merge field <kbd>%Number1%</kbd>. Acceptable static values include whole, negative, and decimal numbers, such as <kbd>1</kbd>, <kbd>-5</kbd>, <kbd>.5</kbd>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d168565e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Maximum Value</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d168565e52 ">
            <p style="margin-bottom:0;">Sets the highest selectable number in the range. Accepts dynamic and static values. For example, to enter the value of an element whose name is <kbd>Number1</kbd>, enter the merge field <kbd>%Number1%</kbd>. Acceptable static values include whole, negative, and decimal numbers, such as <kbd>1</kbd>, <kbd>-5</kbd>, <kbd>.5</kbd>.</p>
          </td>

        </tr>
      </tbody>
    </table>