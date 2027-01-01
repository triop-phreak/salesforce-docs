---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c8add8e0a9c112abf914a1a87dca3eaaf8e9688d155e660cf969fea6867410d
title: Creating a New Version of a Contract Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_new_version_of_a_contract_document_379679.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_new_version_of_a_contract_document_379679.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd87150d9572a866d73d1fc1302fa2d85f34f7f6e2ac23b896fe472984c361e1
description: You click Generate to generate the first version of a contract document. When a contract document has already been generated, you can generate a new contract document, using the same template or a different template. The new generated contract document reflects changes to the contract data and template.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a New Version of a Contract Document

You click **Generate** to generate the first version of a contract document. When a contract document has already been generated, you can generate a new contract document, using the same template or a different template. The new generated contract document reflects changes to the contract data and template.

To regenerate the contract document for another version, click **Checkout to Generate**. Vlocity CLM generates a new version of the contract document and locks it, so other users cannot modify the document version at the same time.

To create a new version of a contract document:

1. On the Contract record detail page, expand the **Contract Documents** Visualforce page.
2. Expand the contract document version to generate.
    
    ![Contract Version screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contractdocsvf_checkout.jpg)
3. Click **Check Out to Generate**.
    
    You receive a message indicating that Vlocity CLM will create a new version of the contract document.
4. Click **Continue**.
5. Select a document template to use to generate the contract.
    
    You can select an active document template from which to generate the contract document. Vlocity CLM creates a new version of the contract document and locks it. Vlocity CLM generates contract document sections by applying conditional logic to the selected template and substituting variables.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    ​Salesforce Industries Communications, Media, and Energy Winter '18, Minor release, Version 101.2.900.151 users: Microsoft PowerPoint templates do not appear in the list of templates for contract documents. You can use Microsoft Word templates or Vlocity Web Templates for contracts.
6. Click **Check In** to convert the document to Microsoft Word, PDF, or both, and attach the contract document to the latest version.