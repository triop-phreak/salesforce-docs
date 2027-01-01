---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 835dce89b424c2a9ac347928ba3ad9d07c56f3d832aaa407a36c5a442e77cb54
title: Generating a Contract Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_generating_a_contract_document_379597.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_generating_a_contract_document_379597.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ef157bdf1054cab004fa422772d3f3c755b66ab63634afc7ffa0dfccdfc7bcc
description: Vlocity CLM generates a contract document from a document template associated with the contract. Vlocity CLM stores the contract document in HTML format, but you can create Microsoft Word or PDF contract documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Generating a Contract Document

Vlocity CLM generates a contract document from a document template associated with the contract. Vlocity CLM stores the contract document in HTML format, but you can create Microsoft Word or PDF contract documents.

When you create a new contract, Vlocity CLM creates a Contract Document record. However, Vlocity CLM may or may not generate the contract document itself. Vlocity CLM must be configured for automatic generation.

To generate a contract document:

1. On the Contract record detail page, expand the **Contract Documents** Visualforce page.
    
    ![Contract Document screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/generate_a_contract_document1.jpg)
2. Click **Generate**.
3. Select a document template.
    
    When you assign a template to a contract document, CLM generates a document using the template conditions, mappings, and so on. Vlocity CLM creates a version of that contract document and saves it as an attachment. Vlocity CLM populates the appropriate sections, such as the account name, contact name, list of line items, and terms and conditions.
    
    Vlocity CLM generates contract document sections by applying conditional logic to the selected template and substituting data for variables. Vlocity CLM generates an HTML version of the contract document. The contract document view is read-only.
    
    You can select the format in which to save the contract—Microsoft Word or PDF. Typically, you want to save a contract as a Microsoft Word document so others can edit it, if necessary. After all parties agree on the contract, you can save the contract as a read-only PDF file.
    
    Vlocity CLM uses the Salesforce.com PDF rendering service to create PDF documents. This service has its limitations. For more information, see "[Visualforce PDF Rendering Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_output_pdf_considerations.htm)," in the **Visualforce Developer Guide**.
    
    ![Document template screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/generate_a_contract_document1_1.jpg)
4. Click **Check In** to convert the document to Microsoft Word, PDF, or both, and attach the contract document to the latest version.

- **[Creating a New Version of a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_new_version_of_a_contract_document_379679.htm&release=264.0.0&type=5)**  
    You click **Generate** to generate the first version of a contract document. When a contract document has already been generated, you can generate a new contract document, using the same template or a different template. The new generated contract document reflects changes to the contract data and template.
- **[Deleting Document Versions](https://help.salesforce.com/s/articleView?id=ind.v_contracts_deleting_document_versions_379782.htm&release=264.0.0&type=5)**  
    You can delete document versions of your contracts by editing the page layout of the contract.