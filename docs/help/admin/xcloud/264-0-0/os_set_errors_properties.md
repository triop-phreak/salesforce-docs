---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71698d30794a0f5ccc3c679d37c5aaad3ed75453145858f1bdfe99d0ba80fd15
title: Set Errors Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_errors_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_errors_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf89ad44f23674da467e093df20cfe455cee9394740ee6c3720270f877fe5e7e
description: For the managed package runtime, this page contains information on Set Errors Action Properties.
products:
  - Omnistudio
release: "264"
---
# Set Errors Properties (Managed Package)

For the managed package runtime, this page contains information on Set Errors Action Properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note When you use Set Errors, the error message on an input is transient, which means, it vanishes when the user clicks away from the field but reappears if they try to proceed by selecting Next, if not fixed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343499e52">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343499e58">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d343499e52 ">
            <p style="margin-bottom:0;">Element Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343499e58 ">
            <p>The Omniscript element for which an error is to be set.</p>
            <p style="margin-bottom:0;">The name
              of a Set Errors element must be unique within an Omniscript and all the
              reusable Omniscripts it uses.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d343499e52 ">
            <p style="margin-bottom:0;">Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343499e58 ">
            <p>The error message. Options:</p>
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