---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a2d04e905e0b2a1dbe3e3f2a96c87d32917bd516077d60b06b40e710456858a
title: Creating a Contract from a Proposal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_contract_from_a_proposal_377674.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_contract_from_a_proposal_377674.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a93b1c2d0944d740ab3ef42c22f5a1cd02e9ba5796afc010fb8afa9d2cc0e38
description: Generate a proposal using an approved quote, and create a contract from that proposal.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Contract from a Proposal

Generate a proposal using an approved quote, and create a contract from that proposal.

1. Create and approve a quote.
2. On the Quote record detail page, click **Generate Proposal**.
    
    ![Generate Proposal on quote screenshot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_quote_generateproposal.jpg)
    
    The Generate Proposal Omniscript starts.
    
    ![Generate Proposal Omniscript screenshot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_omniscript_instructionsforgeneratingaproposal.jpg)
3. Click **Next**.
4. In the Pick a Template step, select a document template that can be modified and generated.
    
    ![Pick a template screenshot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_omniscript_pickatemplate.jpg)
5. Click **Generate Document**.
6. After the document has been generated, click **Next**.
7. Click **Next** to wrap up the Omniscript.
    
    The Contract detail record page opens.
    
    Vlocity CLM generated the first version of the contract document.
    
    ![Document detail screenshot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contractdocument_versions.jpg)
8. Click **Check Out to Customize**.
9. Click **Continue**.
    
    You can edit the contract in the web browser window. When you do so, Vlocity CLM tracks changes. For more information, see [Customizing a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_a_contract_document_379140.htm&release=264.0.0&type=5 "Customize a contract by changing the contract document. You can start a contract with a document template, but you usually need to edit, or customize, the specific contract. You check out a contract to customize it, ensuring that versions are managed properly. When you check out a contract document, sections that appear in gray are restricted. You cannot change them. When you are finished customizing a contract document, you save it and check it in.").
    
    ![Customize contract screenshot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_customizecontract_redlines.jpg)
10. Click **Save All Sections**.
11. Click **Close**.
12. Click **Check In**.
    
    The Contract Document is now Version 2. Version 1 remains attached to the contract record, however.
    
    ![Document detail screenshot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contractdocument_versions.jpg)
13. Click **Submit for Approval**.
    
    The contract document goes through the approval process. For more information, see [Submitting a Contract for Approval](https://help.salesforce.com/s/articleView?id=ind.v_contracts_submitting_a_contract_for_approval_377059.htm&release=264.0.0&type=5 "Use the Contract State Model for approval and its transitions. Approvals can happen using email, the Vlocity web app, or the Vlocity mobile app.").
    
    ![Submit for approval in contract detail screenshot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contractdetail_submitforapproval.jpg)
    
    ![Contract approval history screenshot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contract_approvalhistory.jpg)
14. After the contract document has been approved, click **Send for eSignature**.
    
    For more information, see [Submitting a Contract for eSignature](https://help.salesforce.com/s/articleView?id=ind.v_contracts_submitting_a_contract_for_esignature_377070.htm&release=264.0.0&type=5 "DocuSign manages the contract document signature flow. After DocuSign gathers the signatures, DocuSign sends the signed contract document back. Vlocity CLM can automatically attach the signed contract document to the latest version of the contract. Vlocity CLM and DocuSign are integrated to use eSignatures.").