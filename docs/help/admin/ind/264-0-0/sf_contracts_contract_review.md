---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71f0a3c08b84f0ad07caef7753320d913168f45f256e0d814766a5b7ba7dc0fb
title: Contract Review in Microsoft 365
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9649ec1fb5cf268baa77ad76abd77db176572abfeb9175da360fee369b597065
description: Salesforce facilitates a seamless internal collaboration and external review process for contract management.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract Review in Microsoft 365

Salesforce facilitates a seamless internal collaboration and external review process for contract management.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To add the add-in to your Microsoft 365 Word: | Microsoft365WordUser |

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

Contracts require negotiation for which you can collaborate on individual contract documents. A well-coordinated and synchronized parallel review process can significantly reduce errors, cycle time, and loss of intermediate information. Salesforce Contracts tracks and shows the changes by using redlines and including the details about who made the change and when.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To maintain the integrity of the contract authoring and review flow, users should avoid manually changing the document mode (status) in Microsoft Word (such as switching from Editing to Reviewing). The system handles the mode changes in the backend, manual updates can break the contract review workflow. In the Microsoft 365 Add-in, the document status cannot be changed manually, this restriction ensures the process remains consistent.

Before you send a contract document for review, generate a contract document in Microsoft Word.

1. [Generate Contract Document Versions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_generate_a_contract_document.htm&release=264.0.0&type=5 "When you create a new contract or modify an existing contract, you can create a new document by selecting a document template or by importing a pre existing document or by creating a document in Microsoft 365.")
2. [Create New Contract Document Versions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_new_contract_document_versions_.htm&release=264.0.0&type=5 "When a contract document has already been generated, you can generate a new contract document, using the same template or a different template.")
3. [Internal review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_internal_review.htm&release=264.0.0&type=5 "Internal review enables authorized team members to analyze and verify contract information, ensuring accuracy and completeness.")
4. [External review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_external_review.htm&release=264.0.0&type=5 "Contract authors can send documents to external parties for evaluation, feedback, and suggested changes. After external reviewers provide their input, the author incorporates the feedback and checks in the final document version.")

- **[Internal Review in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_internal_review.htm&release=264.0.0&type=5)**  
    Internal review enables authorized team members to analyze and verify contract information, ensuring accuracy and completeness.
- **[External Review in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_external_review.htm&release=264.0.0&type=5)**  
    Contract authors can send documents to external parties for evaluation, feedback, and suggested changes. After external reviewers provide their input, the author incorporates the feedback and checks in the final document version.
- **[Reviewer Type and Access Mode in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_reviewer_type_and_access_mode.htm&release=264.0.0&type=5)**  
    Salesforce Contracts enables different types of reviewers to collaborate on the documents with varying access permissions.
- **[Internal and External Reviewer Statuses in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_internal_and_external_reviewer_statuses.htm&release=264.0.0&type=5)**  
    Salesforce Contracts supports various reviewer statuses to enable contract authors to monitor and evaluate document review progress.
- **[External Reviewer Type in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_external_reviewer_type.htm&release=264.0.0&type=5)**  
    Salesforce Contracts enables different types of external reviewers with varying access permissions to collaborate on the documents.