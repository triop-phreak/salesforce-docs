---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b54ec12dda360d335eeb8f30b8372fc5d3419fbb8af0e48ccf59242b74b4aae7
title: Integration Procedure Action for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedure_action_for_integration_procedures_53279.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action_for_integration_procedures_53279.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b89472629834fbe00a69aaec68768bcb355b05b5cadfa49990d9cde3044fe785
description: The Integration Procedure Action runs a subordinate Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Action for Integration Procedures

The Integration Procedure Action runs a subordinate Integration Procedure.

To specify that the subordinate Integration Procedure runs asynchronously, as a [Salesforce future method](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_invoking_future_methods.htm) (which can return no data to the calling Integration Procedure), select **Remote Options** and enter **useFuture:** as a key and **true** as its value. When you run the Integration Procedure, you can see the future call in the debug log. To pass in data as key/value pairs, use the **Additional Input** property.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34486e53">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34486e59">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d34486e53 ">
            <p style="margin-bottom:0;">Integration Procedure</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34486e59 ">
            <p style="margin-bottom:0;">Specifies the Integration Procedure to be run in the format
              Type_Subtype.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d34486e53 "><a name="os_integration_procedure_action_for_integration_procedures_53279__ul_syz_kzz_gcc"><!-- --></a>
            <ul id="os_integration_procedure_action_for_integration_procedures_53279__ul_syz_kzz_gcc">
              <li>Disable Chaining</li>

              <li>Disable Chainable (If you're using the designer on a managed
                package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34486e59 ">
            <p style="margin-bottom:0;">Disables the Chainable settings of the subordinate Integration Procedure.
              Doesn't affect the Queueable settings. Unchecked by default.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d34486e53 ">
            <p style="margin-bottom:0;">Remote Options</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34486e59 ">
            <p style="margin-bottom:0;">Specifies additional properties for the Integration Procedure as key-value
              pairs.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d34486e53 ">
            <p style="margin-bottom:0;">Additional Input</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34486e59 ">
            <p style="margin-bottom:0;">Specifies additional data for the Integration Procedure as key-value
              pairs.</p>
          </td>

        </tr>
      </tbody>
    </table>