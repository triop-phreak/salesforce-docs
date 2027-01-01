---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ccfa15da33076007409f87bc59c010e4a570312a7809b7c96b7f77a8386c8ef
title: Contract Document Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_document_management_379223.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_document_management_379223.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19746f3eee66f21b9dee52b098c3ba4224af1dcdfc50a4e6faaa7d400eb8fab8
description: Contracts require negotiation. Changes in a contract may require that it be sent for approvals and signatures. The administrator can configure which types of changes require approval. For example, if a change to the contract affects pricing, approvals or signatures are required. However, if a change does not affect pricing, such as a typo or name misspelling, approvals or signatures are not required.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Document Management

Contracts require negotiation. Changes in a contract may require that it be sent for approvals and signatures. The administrator can configure which types of changes require approval. For example, if a change to the contract affects pricing, approvals or signatures are required. However, if a change does not affect pricing, such as a typo or name misspelling, approvals or signatures are not required.

You can collaborate on individual contract documents. Vlocity CLM tracks changes and displays them in the same manner that Microsoft Word displays changes, using redlines and including information about who made the change and when. You can compare two versions of a contract document side-by-side in Vlocity CLM.

Before you send a contract for review outside of Vlocity CLM, generate a contract document in Microsoft Word format. For more information, see [Generating a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_generating_a_contract_document_379597.htm&release=264.0.0&type=5 "Vlocity CLM generates a contract document from a document template associated with the contract. Vlocity CLM stores the contract document in HTML format, but you can create Microsoft Word or PDF contract documents."). You provide the Microsoft Word document to an external reader who changes the document, with or without the Microsoft Word Track Changes feature enabled.

After you modify a document outside of Vlocity CLM, you can upload it to Vlocity CLM for reconciling. Note that restricted sections are not modified. You, as the internal user, review the changed document and accept or reject the changes in Microsoft Word. Then, you upload the Microsoft Word document to Vlocity CLM.

Vlocity CLM creates a new contract document version and attaches the Microsoft Word file to the new version. Using Vlocity CLM, you reconcile the changed Microsoft Word document with the online contract document.

Vlocity CLM syncs sections changed in the Microsoft Word document back to contract document sections, and the document can be viewed in CLM with the changed section.

- **[Sharing or Sending a Contract Document for Review](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sharing_or_sending_a_contract_document_for_review_379232.htm&release=264.0.0&type=5)**  
    To send a contract document for review, you download it as a Microsoft Word or PDF file. Sending a contract for review is not the same as sending it for approval.