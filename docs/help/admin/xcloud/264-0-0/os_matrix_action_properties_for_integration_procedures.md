---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a0c07793aa0c5468e9376a536463f81b56f95bea8e21e691a1e9e6553bce24e
title: Matrix Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_matrix_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_matrix_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10e00f0801636d480f9b45dd3cd45faaa50dc2fdbb418e253dd04759ed5cab17
description: For the managed package runtime, these properties are unique to or function in a unique manner in Matrix Actions. The Matrix Action calls a calculation matrix with specified inputs and returns the result to the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Matrix Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Matrix Actions. The Matrix Action calls a calculation matrix with specified inputs and returns the result to the Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326655e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326655e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e46 ">
            <p style="margin-bottom:0;">Matrix Input Parameters: Data Source</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e52 ">
            <p style="margin-bottom:0;">Name of a data JSON node in the Integration Procedure that contains a value to pass to the calculation matrix</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e46 ">
            <p style="margin-bottom:0;">Matrix Input Parameters: Filter Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e52 ">
            <p style="margin-bottom:0;">Name of the corresponding calculation matrix input parameter that accepts the value</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e46 ">
            <p style="margin-bottom:0;">Matrix Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e52 ">
            <p style="margin-bottom:0;">Calculation matrix name</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e46 ">
            <p style="margin-bottom:0;">Remote Options</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e52 ">
            <p style="margin-bottom:0;">Additional options to pass to the calculation matrix</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e46 ">
            <p style="margin-bottom:0;">Default Matrix Result</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d326655e52 ">
            <p style="margin-bottom:0;">Value to return if the calculation matrix returns null</p>
          </td>

        </tr>
      </tbody>
    </table>