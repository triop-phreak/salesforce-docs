---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ff6c82f29fedaaa711e9989023de8f803a26698493276daa3241d7607f73441
title: Customize Multimodal Document Extraction with Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_singleext_promptbuilder_extraction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_promptbuilder_extraction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bec7504629865e2daa603fe44582996b0483e6d26522fe5373e02524bed4cc1b
description: Refine extraction for complex clauses and contract fields by modifying prompts and using a different model. Use Prompt Builder to create a new version of the standard template. This step is optional and not required for standard extraction.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Customize Multimodal Document Extraction with Prompt Builder

Refine extraction for complex clauses and contract fields by modifying prompts and using a different model. Use Prompt Builder to create a new version of the standard template. This step is optional and not required for standard extraction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47272e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47272e74 ">To modify the standard prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47272e74 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that the Prompt Builder and Einstein licenses are enabled in your org.

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. Open the prompt template used for contract and clause extraction.
    
    |  |  |
    | --- | --- |
    | Entity Extraction | For standard contract data retrieval. |
    | Document Clause Extraction | For retrieving clause data. |
3. Modify the prompt.
    
    When results are inaccurate, first try switching the model before modifying the prompt instructions. Changing the model often resolves accuracy issues without requiring complex prompt engineering.
    
    1. Save a new version of the template.
    2. In Prompt Builder, use the model selector to change the model.
    3. If needed, add instructions to improve accuracy by including contextual guidance, such as document sections or formatting, and refine how clauses or values are identified.
        
        Modify the base prompt descriptions only if model switching doesn’t resolve the issue. To prevent hallucinations, avoid changing the default fields.
4. Save the template and activate it.
5. Preview the extraction results.
    1. Go to the extraction template’s Preview tab.
    2. Upload a document, and click **Show Response**.
    3. Review the extracted results.
    4. If needed, change the LLM model and refine the prompt further.
        
        The extraction behavior updates based on the modified prompt and selected model.