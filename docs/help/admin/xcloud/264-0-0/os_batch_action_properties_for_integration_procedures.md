---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fda4cdf9f12a44bd830881fba45e623e970a4173e7f943b7ee92b72214a39aa0
title: Batch Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_batch_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_batch_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d74fc1e03f47b355ca2b1dab67a84ea59b4bdc4efe3dbc7b7cccd86c5726b248
description: For the managed package runtime, these properties are unique to or function in a unique manner in Batch Actions. The Batch Action runs a Vlocity Scheduled Job with a Data Source Type of Data Input, Query, List Input, or No Input. A Vlocity Scheduled Job calls either another Integration Procedure or a VlocityOpenInterface.
products:
  - Omnistudio
release: "264"
---
# Batch Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Batch Actions. The Batch Action runs a Vlocity Scheduled Job with a **Data Source Type** of **Data Input**, **Query**, **List Input**, or **No Input**. A Vlocity Scheduled Job calls either another Integration Procedure or a VlocityOpenInterface.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221251e65">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221251e71">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d221251e65 ">
            <p style="margin-bottom:0;">Select Scheduled Job</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221251e71 ">
            <p style="margin-bottom:0;">Specifies the job to run. Only active jobs are listed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d221251e65 ">
            <p style="margin-bottom:0;">Input List Key</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221251e71 ">
            <p>For invoking a Vlocity Scheduled Job with a <strong class="uicontrol">Data Source Type</strong> of <strong class="uicontrol">List Input</strong>. Specifies the JSON node in the input that contains the list.</p>
            <p style="margin-bottom:0;">Available in Spring '20 and later releases.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d221251e65 ">
            <p style="margin-bottom:0;">Batch Options</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221251e71 ">
            <p style="margin-bottom:0;">(Optional) Specifies Key/Value pairs to be passed to the job as parameters, such as <code>chainable true</code> or parameters needed by the Integration Procedure or <span class="apiname">VlocityOpenInterface</span>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d221251e65 ">
            <p style="margin-bottom:0;">Is Batch Chainable?</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221251e71 ">
            <p style="margin-bottom:0;">(Optional) Specifies whether the Integration Procedure that the job calls is chainable. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_settings_for_long_running_integration_procedures.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, you can use chainable and queueable chainable settings to avoid hitting Salesforce governor limits when invoking long-running Integration Procedures. You can also chain on one or more specific long-running steps.">Settings for Long-Running Integration Procedures (Managed Package)</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>