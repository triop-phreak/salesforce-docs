---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac4ce7d3c39b3268d958427e8624ca88f6752835fc34ffadfc763fe88b849f4a
title: Extract Contract Details and Clauses with Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf-contracts_extract_contract_details_and_clauses_with_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf-contracts_extract_contract_details_and_clauses_with_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef171d60b7d8c78aa6ba12773b842d90ae6987bddd8c4ce2f83567074dafd616
description: Use Contracts AI to identify and extract contract details and clauses from a PDF. You can initiate multiple extractions simultaneously. The in-app notification shows the success or failure of the contract extraction and when an extracted clause is added to the clause library.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Extract Contract Details and Clauses with Contracts AI

Use Contracts AI to identify and extract contract details and clauses from a PDF. You can initiate multiple extractions simultaneously. The in-app notification shows the success or failure of the contract extraction and when an extracted clause is added to the clause library.

**Prerequisites**

- You’ve configured a contract extraction template.
- Your context definition is active.
- You’ve pulled the user-defined fields to the contract layout so that the values extracted from the document are visible in the corresponding extracted fields. The field-level security for each of these fields is set to visible for the user profile.
- You’ve completed the extraction single document or bulk extraction setup.
- If the Contract Document Extraction setting was already enabled in your Salesforce org, disable and re-enable the setting for creating the default contract extraction template. Without this step, the default contract extraction template won't appear in the extraction template list.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6510e106">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6510e109">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e106 ">To extract contract and clause details from PDFs</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e109 ">
              <p>Contracts AI User</p>
              <p>AND</p>
              <p>Prompt Template User</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

You can access the extracted field values from the Extracted Values link. These extracted values correspond to the attributes defined in the context definition. For example, if you’ve configured a user-defined field named Region in the context definition. The generative AI extracts data for the Region field from the document. However, the app doesn’t show this data in the Fields Extracted pane if the Region field isn’t configured in the contract’s page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note After you click Get Started with Extraction, to exit you must close the tab because no Back button is available.

1. From the App Launcher, find and select **Contracts**.
2. Click **Extract Contract Details**.
    
    The Contract Extract Results list view opens. You can view the extractions with their respective statuses and extraction details such as content document, and created by.
3. To select a PDF file to extract contract and clause details, click **Get Started with Extraction**.
4. Select a file from the list or upload a file from your system.
    
    By default, the uploaded file isn’t automatically selected. Select the uploaded file that you want to extract.
5. Click **Extract from File**.
    
    ![The default contract extraction template is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extraction_template_2.png)
    
    The default contract extraction template is selected.
6. Complete one of these actions.
    
    - Use the default extraction template to extract predefined contract fields from the file.
    - Select an extraction template that you’ve created.
    
    The record type field is populated based on the extraction template settings. By default, all contract fields are selected for extraction in the Contract Extraction section. You can deselect the user-defined fields that you don’t want to extract.
7. To extract the clauses within the PDF file, select **All Contract Clauses**.
8. Wait for the previewer to load, and then click **Upload for Extraction**.
    
    The Contract Extraction Results page opens with the status Extraction in Progress. To start reviewing the extracted contact, wait for the status to change to Review Not Started.
9. To review the extracted contract details, select the **View** dropdown.
    
    The view option is available only when the status is Review Not Started or Review In Progress.
10. Go to the Extracted Contract Fields tabs.
    
    ![View the extraction results and the PDF used for extraction.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_extractclauses_1.png)
    
    The extracted contract data appears in a layout that’s consistent with the contract’s record type associated with the extraction template.
11. Review the extracted contract field values.
    1. To view the extracted values corresponding to each field, click **Extract Values** under the specific field.
    2. Select the corresponding check icon to select a value.
12. Modify the extracted contract field values if required. For example, update the contract term and the contract start date.
13. To create a contract record, ensure all the required contract fields are populated.
14. Save your changes.
    
    This action temporarily saves the updates in the Contract Extraction Result object and the status of the extracted result changes to Review in Progress.
15. Go to the Extracted Contract Clauses tab.
    
    ![Status of the extracted clauses changes once reviewed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_extractclauses_2.png)
    
    1. To preview the extracted clause content, click ![Preview icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractsai_previewicon.png).
    2. Use the dropdown actions to edit or delete the extracted clause.

#### See Also

- [Redraft Extracted Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_redraft_extracted_clause.htm&type=5&language=en_US)
- [Review Extracted Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_review_extracted_clause.htm&type=5&language=en_US)
- [Compare Bulk and Single Document Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_compare.htm&type=5&language=en_US)
- [Bulk Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_overview.htm&type=5&language=en_US)
- [Single Document Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_overview.htm&type=5&language=en_US)