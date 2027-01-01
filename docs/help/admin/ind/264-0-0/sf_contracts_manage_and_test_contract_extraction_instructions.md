---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 339411a307198a224e2d539dce16d6bc45e4cf9a65f8993f661bb054a8aca9e2
title: Manage and Test Contract Extraction Instructions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_manage_and_test_contract_extraction_instructions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_and_test_contract_extraction_instructions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 994196059a644688f3d326c7cc1de8e10e33e65d1d8b6cdceeca253ba3a1a219
description: Set up and refine extraction instructions for standard and custom fields. Upload PDF files to test extraction results in the Preview tab, adjust field-level instructions to improve LLM accuracy, and save the validated instructions to extraction templates for runtime use.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Manage and Test Contract Extraction Instructions

Set up and refine extraction instructions for standard and custom fields. Upload PDF files to test extraction results in the Preview tab, adjust field-level instructions to improve LLM accuracy, and save the validated instructions to extraction templates for runtime use.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Professional**, **Enterprise**, **Unlimited**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43491e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43491e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d43491e82 ">To prompt test instructions in Industries Einstein </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d43491e85 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Contracts AI User</p>
              <p>AND</p>
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d43491e82 ">To prompt test instructions in Document AI</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d43491e85 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Contracts AI User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d43491e82 ">To prompt test instructions in Multimodal Extraction</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d43491e85 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Contracts AI User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Contracts AI, and then select **Contract Extraction**.
2. Open the extraction template that you want to modify.
3. Click the **Preview** tab.
    
    If extraction results require refinement, go to the Entity Extraction and Clause Extraction tabs to update descriptions for custom fields and clauses. These descriptions are stored at the context attribute level and remain available even if mappings are reset. Model selection is available only when Document AI is enabled and can be changed from the Extract Document Fields section. For multimodal extraction, change the model using Prompt Builder. Model selection isn’t available for Industries Einstein.
4. Click **Upload Files**.
5. Find and select the file from your computer, and then click **Open**.
    
    After the files are processed, the Show Response button appears.
6. Click **Show Response**.
    
    In the Preview Prompt Response, review the extracted field and clause values based on the tab you’re viewing. To test clause extraction, open the Clause Extraction tab and click Show Response for the same uploaded file. If the results aren’t satisfactory, update the prompt instructions for the relevant entities and generate the response again. You can also change the document extraction model when applicable. Repeat this process until the results meet your requirements.
    
    In the prompt response, you can see each mapped field and its extracted values.
7. Save your changes.
    
    You can now use the prompt template during runtime to extract entity values.
    
    The prompt instructions are saved to context mapping.