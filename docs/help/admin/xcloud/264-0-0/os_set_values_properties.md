---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff7efd04fc0e5ece380f69b7872a871a5f39c7ffd179bbd4e9c798dddeae74de
title: Set Values Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_values_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 756451c3e2febd8c1352336aacdbfc443a92b9f6e8983cebdcb0fbec0b55d68c
description: For the managed package runtime, this page contains information on Set Values Properties.
products:
  - Omnistudio
release: "264"
---
# Set Values Properties (Managed Package)

For the managed package runtime, this page contains information on Set Values Properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101224e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101224e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d101224e46 ">
            <p style="margin-bottom:0;">Element Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101224e52 ">
            <p style="margin-bottom:0;">The JSON node for which a value is to be set.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d101224e46 ">
            <p style="margin-bottom:0;">Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101224e52 ">
            <p>The value to assign to the JSON node. Options:</p>
            <ul>
              <li>
                <p>Merge fields from a previous step (%elementName%)</p>
              </li>

              <li>
                <p>Literal value</p>
              </li>

              <li>
                <p>Concatenated values</p>
              </li>

              <li>
                <p>Results of formulas and functions</p>
              </li>

              <li>
                <p>Expressions that combine the options: "Case Status: %caseStatus%"</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>