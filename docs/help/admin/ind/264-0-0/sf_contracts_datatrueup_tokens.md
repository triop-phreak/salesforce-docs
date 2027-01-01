---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0889018fc6b67689367124fa478a40ed474df6c62dd5a31ec83f777711ed0928
title: Data True-Up Tokens in Document Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datatrueup_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26efc3b285f46684d0d170451203a7154278889b4b61e93906680a4a9e2eae8c
description: Use Data True-Up tokens in DOCX templates to enable two-way syncing between document content and Salesforce record field values.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Data True-Up Tokens in Document Templates

Use Data True-Up tokens in DOCX templates to enable two-way syncing between document content and Salesforce record field values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Data True-Up Token Overview

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58928e73">Data True-up Token</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58928e76">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Definition</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">A special merge token used to compare and sync field values between a document and its Salesforce record.</td>

          </tr>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Token Format</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">
              <p>The <code>DT_</code> prefix is required to enable Data True-Up functionality. For example: <code>{{DT_FieldName}}</code>.</p>
              <p>Only the <code>DT_</code> prefix is required. The token mapping from Context Service
                must follow this structure:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>
         {
         "DT_&lt;tokenkey&gt;": {
         "objectId": "&lt;ID of the object for which the field value is computed&gt;",
         "objectName": "&lt;Name of the reference object&gt;",
         "fieldName": "&lt;Name of the field from which the value is retrieved&gt;",
         "fieldValue": "&lt;Actual value of ObjectName.FieldName&gt;"
         }
         }
        </code></pre>
              <p>For example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>
         {
         "DT_start": {
         "objectId":"800X4000001ohuvIAA",
         "objectName": "Contract",
         "fieldName": "StartDate",
         "fieldValue": "2022-08-20"
         }
         }
        </code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Purpose</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">Enables push and pull of field values through the Microsoft 365 Word add-in during document editing.</td>

          </tr>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Supported Template Types</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">Microsoft 365 Word</td>

          </tr>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Supported Objects</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">Standard and custom objects. Only parent-level fields are supported for syncing.</td>

          </tr>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Not Supported</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">Child object fields, PPTX templates, PDF files</td>

          </tr>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Tool Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">Microsoft 365 Word add-in</td>

          </tr>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Hover Label in Word</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">When you click tokens with <code>DT_</code> prefix, they appear with a content
              boundary labeled <strong class="uicontrol">Data True-up field</strong>. This helps you distinguish them
              from other token types, such as variable tokens.</td>

          </tr>
          <tr class="">
            <td data-label="Data True-up Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e73 ">Additional Notes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58928e76 ">If you delete an entire line that contains a DT token value in a downloaded document,
              the associated content boundary can also be removed.</td>

          </tr>
        </tbody>
      </table>