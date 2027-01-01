---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 141d8742cfce66b1cce8ffdfb70b21ac0e29f880fba73bd13c14d386985f2e01
title: Matrix Action Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_matrix_action_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_matrix_action_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12c7f0b352b471b67d0a91fe89e06ec183b7f42d43924b1724eb1d8b5dc756c3
description: For the managed package runtime, this page contains information on Matrix Action Properties.
products:
  - Omnistudio
release: "264"
---
# Matrix Action Properties (Managed Package)

For the managed package runtime, this page contains information on Matrix Action Properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25746e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25746e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e46 ">
            <p style="margin-bottom:0;">Data Source</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e52 ">
            <p style="margin-bottom:0;">Name of a JSON node that provides input for the calculation matrix.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e46 ">
            <p style="margin-bottom:0;">Filter Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e52 ">
            <p style="margin-bottom:0;">Value of the JSON node that provides input for the calculation matrix.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e46 ">
            <p style="margin-bottom:0;">Matrix Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e52 ">
            <p style="margin-bottom:0;">Name of the calculation matrix being called.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e46 ">
            <p style="margin-bottom:0;">Post-Transform Data Mapper Interface</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e52 ">
            <p style="margin-bottom:0;">An optional Omnistudio Data Mapper Transform that reformats output data from
              the calculation matrix.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e46 ">
            <p style="margin-bottom:0;">Remote Options</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e52 ">
            <p style="margin-bottom:0;">Key/value pairs that specify additional options for the calculation matrix.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e46 ">
            <p style="margin-bottom:0;">Default Matrix Result</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e52 ">
            <p style="margin-bottom:0;">Key/value pairs that specify the default result if the matrix doesn't return a result.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e46 ">
            <p style="margin-bottom:0;">Execution Date Time</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25746e52 ">
            <p style="margin-bottom:0;">Controls when the matrix executes. If blank, the matrix executes immediately. Supports merge syntax.</p>
          </td>

        </tr>
      </tbody>
    </table>