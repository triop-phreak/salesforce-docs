---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26eb5997e4e2c4767d3704505114e4c10d13ee063ff161e8648b802e68473e12
title: Generate Contract Document Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_generate_a_contract_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_generate_a_contract_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0bb576bbcc6763e91a9bb5dad950d65da57ec203c08c26a982399e549e83ac7
description: When you create a new contract or modify an existing contract, you can create a new document by selecting a document template or by importing a pre existing document or by creating a document in Microsoft 365.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Generate Contract Document Versions

When you create a new contract or modify an existing contract, you can create a new document by selecting a document template or by importing a pre existing document or by creating a document in Microsoft 365.

![Different options to generate a contract document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_generateoptions1.png)

## Generate a Salesforce Contract Document

You can select a document template and generate a contract.

When you select a template and click Generate Document action button, a document is generated using the template conditions, mappings, and so on. A new version of the contract document is generated. The contract document view is read-only. You can select the format to view or download the contract - Microsoft Word or PDF. Typically, you want to save a contract as a Microsoft Word document so others can edit it, if necessary. After all the parties agree on the contract, you can import the contract document as a Word or PDF file.

1. On the Contract record details page, from Select template, select a template to generate the document.
2. Click **Generate Document**.

## Import a Contract Document

You can import a pre existing contract document to generate a new contract document version.

You can import multiple files. The contract document view is read-only. The preview functionality is available for both .docx and .pdf file formats.

1. On the Contract record details page, select **Import Contract** to upload an existing document. You can upload a .pdf and/or .docx file.
2. Select **Upload Files**. After uploading the file, select Done.
3. Select **Import**.

## Create Contract in Microsoft 365 Editor

You can generate a contract document using the Microsoft 365 editor.

1. From the contract document page, select **Create Contract in Microsoft 365** to generate a document using Microsoft 365 editor.
2. Click **Next**. A new contract document opens on a new tab in Microsoft 365 editor.

**See Also**

[Create a Contract Document by Using Clauses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_new_contract_document_with_clauses.htm&release=264.0.0&type=5 "You can add pre-approved clauses to the contract document from the clause library.")