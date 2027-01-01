---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ab93645fa635bad69f1f1229499f23f70ca9f39fd4b8bff327d9132fca33277
title: Integration Procedure Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedure_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e3628628ca6224106dfaa4e1714ae4981d004d72fa63d601526ff84a95a2255
description: For the managed package runtime, these properties are unique to or function in a unique manner in Integration Procedure Actions. The Integration Procedure Action runs a subordinate Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Integration Procedure Actions. The Integration Procedure Action runs a subordinate Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d309092e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d309092e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d309092e46 ">
            <p style="margin-bottom:0;">Integration Procedure</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d309092e52 ">
            <p style="margin-bottom:0;">Specifies the Integration Procedure to be run in the format Type_Subtype.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d309092e46 ">
            <p style="margin-bottom:0;">Disable Chainable</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d309092e52 ">
            <p>If checked, disables the Chainable settings of the subordinate Integration Procedure. Doesn't affect the Queueable settings. Unchecked by default.</p>
            <p style="margin-bottom:0;">This property is available in Winter '20 or later releases.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d309092e46 ">
            <p style="margin-bottom:0;">Remote Options</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d309092e52 ">
            <p style="margin-bottom:0;">Specifies additional properties for the Integration Procedure as key/value pairs.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d309092e46 ">
            <p style="margin-bottom:0;">Additional Input</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d309092e52 ">
            <p style="margin-bottom:0;">Specifies additional data for the Integration Procedure as key/value pairs.</p>
          </td>

        </tr>
      </tbody>
    </table>