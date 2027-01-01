---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ae9597733083ca1e4b6e09ca5dbaa7b3061bc32d2c108d669fe5c622a6a01e7
title: Using Omnistudio Document Generation and Contract Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_foundation_document_generation_differences_from_clm_and_limitations_391722.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_generation_differences_from_clm_and_limitations_391722.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15114868cebdb748298b10d2b8304863f6a59f9b015f11b4dba1134d8477d4a9
description: Omnistudio Document Generation is not fully supported in Vlocity Contract Lifecycle Management (CLM). Understand what the object, file size, and processing limitations are.
products:
  - Omnistudio Document Generation
release: "264"
---
# Using Omnistudio Document Generation and Contract Lifecycle Management

Omnistudio Document Generation is not fully supported in Vlocity Contract Lifecycle Management (CLM). Understand what the object, file size, and processing limitations are.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note If you're not using Contract Lifecycle Management, you can ignore this information.

Vlocity Contract Lifecycle Management features not supported in Omnistudio Document Generation are:

- Web Templates
- Multi-language translation
- Digital Experience (community) guest users
- Contract-related features

Other limits applicable to Omnistudio Document Generation are:

- A 10-MB size limit on client-side generated documents for Winter '22 and later releases. For earlier releases, the size limit is 2-MB.
- File storage limits for server-side document generation due to user licenses
- Governor limits for server-side document generation
- The following objects are not supported:
    
    - ContractDocumentVersion
    - ContractDocVerContentDoc
    - ContractDocVersionSection
    - DocumentTemplate
    - DocumentTemplateSection
    - DocumentTemplateContentDoc
    - DocumentTemplateToken
    - DocTemplateSectionCondition
    - DocumentClause
    - DocumentEnvelope
    - DocumentRecipient
    - EmailMessage
    - Event
    - GeneratedDocument
    - GeneratedDocumentSection
    - Knowledge
    - ObjectStateTransitionAction
    - ObjectStateActionDefinition
    - Task
    - UserEsignVendorIdentifier