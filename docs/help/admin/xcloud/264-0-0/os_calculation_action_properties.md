---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 286a9fb48a14ff61f4b298f4da094bcd6d3679330d93d132982dc417094793df
title: Calculation Action Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_calculation_action_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_calculation_action_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfb14cae1cd88512b772522f1498d7b5c1c3a056ceb7fe53b69ab04269aa001d
description: For the managed package runtime, this page contains information on Calculation Action Properties.
products:
  - Omnistudio
release: "264"
---
# Calculation Action Properties (Managed Package)

For the managed package runtime, this page contains information on Calculation Action Properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64382e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64382e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Remote Class</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Specify the <code>namespace.PricingMatrixCalculationService</code> class, where
              namespace is <code>vlocity_cmt</code>, <code>vlocity_ins</code>, or <code>vlocity_ps</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Remote Method</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Specify the <code>calculate</code> method.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">Remote Timeout (ms)</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Optional timeout in milliseconds. The default is 30000, equivalent to five
              minutes.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">Send Only Extra Payload</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Enables the action to send Extra Payload's Key/Value pairs without including
              the Omniscript's data JSON.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">Configuration Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Name of the calculation procedure.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">Include Inputs</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Check if the Omniscript elements sent to the calculation procedure are at
              the Step level of the Omniscript (not in a block).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">Pre-Transform Data Mapper Interface</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">An optional Omnistudio Data Mapper Transform that prepares input data for
              the calculation procedure. Beginning with Vlocity Insurance and Health
              Spring '20, this property appears in the Remote Properties section.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">Post-Transform Data Mapper Interface</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">An optional Data Mapper Transform that reformats output data from the
              calculation procedure. Beginning with Vlocity Insurance and Health Spring
              '20, this property appears in the Remote Properties section.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">Match Input Variables</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Check if the Omniscript elements sent to the calculation procedure exactly
              match the Variable Ids in the procedure.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Extra Payload</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Sends additional Key/Value pairs. Supports merge field syntax.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Remote Options</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64382e52 ">
            <p style="margin-bottom:0;">Key/value pairs that specify additional class invocation options.</p>
          </td>

        </tr>
      </tbody>
    </table>