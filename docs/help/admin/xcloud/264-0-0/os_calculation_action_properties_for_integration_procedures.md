---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8037183435a37c0eea46d3c94bc712ccc6afae0128a7bdb5b297767060243bfd
title: Calculation Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_calculation_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_calculation_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d40e1544cb6f6184ff5b78d04c2837c7abd9ad038e58e043618d7eff3b5180f
description: For the managed package runtime, these properties are unique to or function in a unique manner in Calculation Actions. A Calculation Action invokes the specified calculation procedure and returns the results to the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Calculation Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Calculation Actions. A Calculation Action invokes the specified calculation procedure and returns the results to the Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158316e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158316e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d158316e46 ">
            <p style="margin-bottom:0;">Remote Class</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158316e52 ">
            <p style="margin-bottom:0;">Set to <code>namespace.PricingMatrixCalculationService</code>, where namespace is <code>vlocity_cmt</code>, <code>vlocity_ins</code>, or <code>vlocity_ps</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d158316e46 ">
            <p style="margin-bottom:0;">Remote Method</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158316e52 ">
            <p style="margin-bottom:0;">Set to <code>calculate</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d158316e46 ">
            <p style="margin-bottom:0;">Configuration Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158316e52 ">
            <p style="margin-bottom:0;">Set to the calculation procedure name.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d158316e46 ">
            <p style="margin-bottom:0;">Remote Options: <code>includeInputs</code>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158316e52 ">
            <p style="margin-bottom:0;">(Optional) Set to <code>true</code> to include the calculation procedure input in the calculation procedure output, which is useful for building pricing data.</p>
          </td>

        </tr>
      </tbody>
    </table>