---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c5dc095e62a5888df29871f8e8d7e562b1b8ec41eef6a8ea96fae27b1c01648
title: Contract Document Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_contract_document_templates_383432.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_contract_document_templates_383432.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e66ac6b3a2df516a4adf11ad4ae9ef80513575ebd4d83dcf54d5d04d91c6bb0
description: A contract document template defines the structure, content, and format of a contract document. Document template content can come from predefined clauses in the clause library, Salesforce objects such as Contract and Contract Line Item, or input JSON data. Content is merged into the contract document during document generation.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Document Templates

A contract document template defines the structure, content, and format of a contract document. Document template content can come from predefined clauses in the clause library, Salesforce objects such as Contract and Contract Line Item, or input JSON data. Content is merged into the contract document during document generation.

Contract templates consist of customizable sections. Each section contains specific information:

- Context information, such as account and contact information, or the order number
- Product line items, subsections for recurring and nonrecurring price items
- Total price information
- Terms and conditions, which may be common to the template, based on context, or based on products

Each template record must have a unique name. You can create multiple versions of a template, but only one version can be active at one time. Document templates are versioned. After you associate an active template with a contract document version, you can’t modify the template. You can disassociate a template from a contract document version. However, you’ll typically create a new version of the document template. Then, previous template versions remain associated with the appropriate contracts, and the terms from those templates continue to apply to those contracts.

An active document template is associated with a Contract Document record to generate the contract document. When a contract is generated, contract data merges with document template sections, replacing variables and applying conditions.

When a user creates a contract, Vlocity CLM generates the contract document from the attached, active document template. Active document templates are pre-approved for use. A document template defines the contract document structure and content. A template includes sections, which include clauses, images, context sections, signature sections, and so on. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template. This document is a standard contract and is typically version one of the contract.

A document template is an assembly of sections. The sections appear in the sequence in which they’re expected to appear in the contract document. When you create a template from scratch, you must add sections to the template and arrange them in the appropriate sequence.

Variables, also known as tokens, defined in the document template sections or inherited from clauses can be bound to Salesforce object fields or input JSON data. You can map document templates to Salesforce objects to merge data from the objects into document template sections to produce the final contract document. You can also map document templates to data in JSON format.

There are two types of contract document templates, based on how token mapping occurs:

- Templates with object-based mappings have existed since Vlocity CMT V11. Each token in a contract document section is mapped to an SFDC object field. The supported objects are Asset, Contract, Opportunity, Order, and Quote.
- Templates with JSON-based mappings were introduced in Vlocity Insurance Summer '17 Version 890.26 and ​Salesforce Industries Communications, Media, and Energy Summer '17 Version 900.72-73. Data in JSON format can come from any source.

A template designer can define either type of template and the user experience of generating, redlining, and working with contract documents is seamless. Redlining is a feature supported only for internal use at your company; isn’t supported for you to use externally with your customers. The end user need not know on which type of template the document is based.

Beginning in ​Salesforce Industries Communications, Media, and Energy Winter '18, Minor release, Version 101.2.900.151, you can use Microsoft Word and Microsoft PowerPoint templates. For more information, see [Creating a Microsoft Word or Microsoft PowerPoint Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_microsoft_word_or_microsoft_powerpoint_template_380211.htm&release=264.0.0&type=5 "Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The size limit on client-side generated documents is 10-MB for Winter '22 and later releases. For earlier releases, the size limit is 2-MB.

You can reuse document templates to create contract documents for multiple contracts. You can also use document templates to generate other types of documents from orders or quotes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Do not confuse Vlocity Document Templates with Vlocity Templates. Vlocity Document Templates provide a basis for contracts and other documents you create in Vlocity. Vlocity Templates enable web designers to completely restyle Vlocity Cards, Layouts, and Omniscript elements with standard HTML5, CSS3, and AngularJS.

- **[Understanding JSON-Based Mapping Contract Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_understanding_json_based_mapping_contract_templates_383469.htm&release=264.0.0&type=5)**  
    Tokens, also known as variables, defined in the document template sections or inherited from clauses, can be bound to Salesforce object fields or input JSON data. The data is merged into document template sections when the final contract document is generated.
- **[Using Object-Based or JSON-Based Document Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_object_based_or_json_based_document_templates_383511.htm&release=264.0.0&type=5)**  
    There are two types of contract document templates, based on how token mapping occurs: object-based and JSON-based. Templates based on Microsoft Word and Microsoft PowerPoint documents must be JSON-based.