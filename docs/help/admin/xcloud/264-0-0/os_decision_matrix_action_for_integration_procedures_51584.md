---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4bd02f1449ed08bf2f910c9ad3ba2d2033f7b8468ebe19692d44002fc2f756c
title: Decision Matrix Action for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_decision_matrix_action_for_integration_procedures_51584.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_decision_matrix_action_for_integration_procedures_51584.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e26166032b29d9beb96fbcf0e700535ed8c0966404cc0df925f06e5c23663f98
description: The Decision Matrix Action calls a Decision Matrix with specified inputs and returns the result to the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Decision Matrix Action for Integration Procedures

The Decision Matrix Action calls a Decision Matrix with specified inputs and returns the result to the Integration Procedure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note You can ignore a `Calculation Matrix: Not Found` error when exporting an Integration Procedure that calls a Decision Matrix.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49380e40">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49380e46">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e40 "><a name="os_decision_matrix_action_for_integration_procedures_51584__ul_kcl_lzk_gcc"><!-- --></a>
            <ul id="os_decision_matrix_action_for_integration_procedures_51584__ul_kcl_lzk_gcc">
              <li>Input Parameters: Data Source</li>

              <li>Matrix Input Parameters: Data Source (If you’re using the designer on a
                managed package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e46 ">
            <p style="margin-bottom:0;">Name of a data JSON node in the Integration
              Procedure that contains a value to pass to the Decision Matrix</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e40 "><a name="os_decision_matrix_action_for_integration_procedures_51584__ul_oyt_4zk_gcc"><!-- --></a>
            <ul id="os_decision_matrix_action_for_integration_procedures_51584__ul_oyt_4zk_gcc">
              <li>Input Parameters: Filter Value </li>

              <li>Matrix Input Parameters: Filter Value (If you’re using the designer on a
                managed package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e46 ">
            <p style="margin-bottom:0;">Name of the corresponding Decision Matrix input parameter that accepts the value</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e40 "><a name="os_decision_matrix_action_for_integration_procedures_51584__ul_ngf_rzk_gcc"><!-- --></a>
            <ul id="os_decision_matrix_action_for_integration_procedures_51584__ul_ngf_rzk_gcc">
              <li>Decision Matrix Name</li>

              <li>Matrix Name (If you’re using the designer on a managed package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e46 ">
            <p style="margin-bottom:0;">Name of the Decision Matrix.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e40 ">
            <p style="margin-bottom:0;">Remote Options</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e46 ">
            <p>Additional options to pass to the Decision
              Matrix. These options are predefined, but you can also pass options specific
              to the matrix.</p>
            <ul>
              <li><code>executionDateTime</code> — Sets the
                Effective Date of the Decision Matrix.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e40 ">
            <p style="margin-bottom:0;">Default Matrix Result</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49380e46 ">
            <p style="margin-bottom:0;">Value to return if the Decision Matrix returns null</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)
- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&language=en_US)
- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&language=en_US)