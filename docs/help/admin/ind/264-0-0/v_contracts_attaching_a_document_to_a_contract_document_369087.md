---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f2a13a24e37c0f2942adf8151f908bbdc8c536119d444a50a86c2e85cb5008f
title: Attaching a Document to a Contract Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_attaching_a_document_to_a_contract_document_369087.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_attaching_a_document_to_a_contract_document_369087.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 006f5b75b1a07ee8b33f3dd6f84be61f322ed6e7d7915cb895e451a57caed731
description: The contents of an attached contract document must always be synchronized with the checked in, online version. Every document version must have a system-generated document attached to it. When an online contract document is finalized—checked in, generated, or imported—Vlocity CLM automatically generates a document in Microsoft Word, PDF, or both and attaches it to the latest contract version.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Attaching a Document to a Contract Document

The contents of an attached contract document must always be synchronized with the checked in, online version. Every document version must have a system-generated document attached to it. When an online contract document is finalized—checked in, generated, or imported—Vlocity CLM automatically generates a document in Microsoft Word, PDF, or both and attaches it to the latest contract version.

When a user checks in a new document, the ContractDocumentAttachOption Contract Type setting determines the type of document attached.

To specify the type of document to attach to a contract document:

1. On the Contract Types tab, click the appropriate contract type.
2. Click the **Related** tab.
    
    ![The ContractDocumentAttachOption setting on the Contract Type Settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contractdocumentattachoption.png)
3. Next to ContractDocumentAttachOption, click **Edit**.
4. In **Setup Value**, enter one of the following values:
    
    - **Word**—automatically attach a Microsoft Word file. This is the default action, and is recommended.
    - **Word,PDF**—automatically attach both Microsoft Word and PDF files.
    - **PDF**—automatically attach a PDF file.
        
        Depending on the type of template that you use, Vlocity may use the Salesforce PDF Rendering Service. For details about the PDF conversion, see [Understanding PDF Conversion in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_understanding_pdf_conversion_in_clm.htm&release=264.0.0&type=5 "Starting with Summer '19, CLM converts generated files to .pdf format using conversion options based on the type of template. CLM uses the PDFGenerationSource custom setting to control what conversion option to use. Based on what you select and the template type you're using, this affects the availability of the documents that you can download and attach after generating documents.").
        
        Vlocity CLM uses the Salesforce.com PDF rendering service to create PDF documents. This service has its limitations. For more information, see "[Visualforce PDF Rendering Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_output_pdf_considerations.htm)," in the **Visualforce Developer Guide**.
    - **None**—do not automatically attach any document. This is not recommended.
5. Click **Save**.