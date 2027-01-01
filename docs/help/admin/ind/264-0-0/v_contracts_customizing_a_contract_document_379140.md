---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8042b69681c3ed32cc79e7e677f333a1022f482aa67f7f04906ddf75e50a86b0
title: Customizing a Contract Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_customizing_a_contract_document_379140.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_a_contract_document_379140.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 566d9f7490427c38a43ee5c3da0f107e513bee235306b788360fe789688ae1db
description: Customize a contract by changing the contract document. You can start a contract with a document template, but you usually need to edit, or customize, the specific contract. You check out a contract to customize it, ensuring that versions are managed properly. When you check out a contract document, sections that appear in gray are restricted. You cannot change them. When you are finished customizing a contract document, you save it and check it in.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Customizing a Contract Document

Customize a contract by changing the contract document. You can start a contract with a document template, but you usually need to edit, or customize, the specific contract. You check out a contract to customize it, ensuring that versions are managed properly. When you check out a contract document, sections that appear in gray are restricted. You cannot change them. When you are finished customizing a contract document, you save it and check it in.

Customizing is also known as editing or redlining.

You can download a PDF or Microsoft Word file. The contract document view is read-write. Vlocity CLM locks the contract document version when the procedure begins, and unlocks it when it ends.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note Server-side document generation isn’t supported with Vlocity CLM operations such as compare, check out to generate or customize, and reconcile.

To customize a contract:

1. On the Contract record detail page, expand the **Contract Documents** Visualforce page.
    
    ![Create New Version screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_version_of_a.jpg)
2. Click **Check Out to Customize**.
    
    You receive a message indicating that Vlocity CLM will create a new version of the contract document.
3. Click **Continue**.
    
    Vlocity CLM creates a new version of the contract document from the latest active version, and locks the contract document so other users cannot modify it at the same time.
    
    The contract opens in HTML format. You can edit any part of the document that is not restricted.
    
    ![Service Agreement example first page screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/customize_a_contract_document.jpg)
4. Click the section to edit.
    
    The rich text editor opens.
    
    ![Service Agreement example screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/customize_a_contract_document_1.jpg)
5. Edit the section by typing or using the editor tools.
    
    When you edit a section, it becomes an nonstandard section. A contract with one or more nonstandard sections becomes a nonstandard contract. Vlocity CLM sets the **Nonstandard** field on the Contract record.
    
    ![Contract Detail non standard check box screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/customize_a_contract_document_2.jpg)
6. Click **Check In** to check in the document.

- **[Continuing to Customize a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_continuing_to_customize_a_contract_document_379184.htm&release=264.0.0&type=5)**  
    If you started to customize a contract, but were interrupted and could not check in the document, you can continue the customization.
- **[Checking In a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_checking_in_a_contract_document_379210.htm&release=264.0.0&type=5)**  
    If you checked out a contract document, you can check it in.