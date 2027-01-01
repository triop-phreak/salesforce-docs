---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88291bce2f0e84f9599c1e62cf60bb8c3dd82e246e8e4fcd6c6b5bd3e1ab81d2
title: Create a Bulk Extraction Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_bulk_extra_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a420a7fc1ec0d5b178004bcc81bab31533050ffb84c467f5e99713337be8ce25
description: Define which documents to process in your connected external repository, the data to extract, and where to store the results.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Bulk Extraction Configuration

Define which documents to process in your connected external repository, the data to extract, and where to store the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48968e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48968e70 ">To create a bulk extraction configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48968e70 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Contracts AI User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud
                Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you have an extraction template that defines the fields and clauses to extract. See [Create a Contract Extraction Template for Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_extraction_template_for_extraction.htm&type=5&language=en_US). For extraction context, you can use the standard ContractsExtractionContext mapping unless you require a cloned or custom context definition. See [Use Context Definitions to Extract Contract Details](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_context_definitions_to_extract_contract_details.htm&type=5&language=en_US). Build and save the template; test in preview before high-volume bulk runs.

1. From Setup, in the Quick Find box, enter Contracts AI, and then select **Contract Extraction**.
2. Click **New Configuration**.
3. Name the configuration, and click **Next**.
4. Select the data space and the UDMO that contains the source documents. Click **Next**.
5. For the file type to extract data from, select **PDF**, and click **Next**.
    
    The system only processes documents that match the selected file type.
6. Select the contract extraction template that defines which fields and clauses to extract, and click **Next**.
    
    If you don’t have a template, see [Create a Contract Extraction Template for Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_extraction_template_for_extraction.htm&type=5&language=en_US). The template you saved defines which fields and clauses to extract. This step only selects which template to use for this bulk job. The record type field populates automatically based on the selected template.
7. Select the document extraction LLM model to use for processing documents, and click **Next**.
    
    If the extraction template that you selected has a predefined LLM model, you can’t change it. To use a different model, select a different template or update the template.
8. Enter a name for the DLO.
9. If your extraction template includes clause extraction, enter a name for the Clause DLO.
10. Save your changes.
    
    After completing the configuration, the status changes to Submitted. Document AI starts processing documents asynchronously in batches. The extraction results appear in Contract Extraction Results.