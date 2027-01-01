---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 646abf977a6cde80ea03c49d779df88d303ebc2dabbdfc915ff57e1dd75a672d
title: Access to Contract Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_access_to_contract_documents_368752.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_access_to_contract_documents_368752.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cea885c3f98d4d5ce0bc10f514ce655718ab62e85cbc136d841b828038680204
description: The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can set the Contract Document Access Control custom setting at the org, profile, or user levels.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Access to Contract Documents

The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can set the Contract Document Access Control custom setting at the org, profile, or user levels.

For more information, see [Configure Access to Contract Documents for Profile](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_access_to_contract_documents_for_profile_368932.htm&release=264.0.0&type=5 "The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can configure the Contract Document Access Control custom setting for profiles using this procedure.") and [Configure Access to Contract Documents for Org](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_access_to_contract_documents_for_org_368888.htm&release=264.0.0&type=5 "The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can configure the Contract Document Access Control custom setting for the entire org using this procedure.").

To use Vlocity CLM, a user profile must have access to the following Apex classes, Visualforce pages, and custom objects:

- Apex classes
    
    - ContractDocumentCreationController
    - ContractDocumentDisplayController
    - ContractDocuSignResource
    - ContractServiceResource
    - CsvReader
    - ITrigger
    - VlocityOpenInterface
    - VlocityOpenInterface2
- Visualforce pages
    
    - ActionIcons
    - ActionImportExport
    - ContractActionBar
    - ContractDocuSignEnvelope
    - ContractDocumentCreation
    - ContractDocumentEditSectionInner
    - ContractDocumentEditSectionOuter
    - ContractDocumentEditSections
    - ContractDocumentEnvelopeReadOnlyList
    - ContractDocumentNewDisplay
    - ContractDocumentPdf
    - ContractDocumentVersionSections
    - ContractLineItemReadonlyList
    - ContractVersionDocumentHtml
    - ContractVersionDocumentPdf
    - ContractVersionReadonlyList
    - ContractVersionSectionsSuperUser
    - ContractVersionSectionsUser
    - DocTemplateList
    - DocuSignCredentialSetup
    - DocumentClause
    - DocumentGeneration
    - DocumentTemplate
    - EntityFilter
    - FrameContractPage
    - OpportunityDocuSignEnvelope
    - OpportunityDocumentPdf
    - OrderDocuSignEnvelope
    - OrderDocumentPdf
    - QuoteDocuSignEnvelope
    - QuoteDocumentPdf
    - StateModelImportExport
    - UploadAttachment
- Custom objects
    
    - ContractDocumentAccessControl\_\_c, Document Access Control
    - ContractEnvelope\_\_c, Contract Document Envelope
    - ContractLineItem\_\_c , Contract Line Item
    - ContractRecipient\_\_c, Contract Recipient
    - ContractSection\_\_c, Contract Document Section
    - ContractVersion\_\_c, Contract Document
    - DocumentClauseCondition\_\_c, Document Clause Condition
    - DocumentClause\_\_c, Document Clause
    - DocumentTemplateSectionCondition\_\_c, Document Template Section Condition
    - DocumentTemplateSection\_\_c, Document Template Section
    - DocumentTemplate\_\_c, Document Template
    - DocumentToken\_\_c, Document Token
    - InterfaceImplementationDetail\_\_c, Interface Implementation Detail
    - InterfaceImplementation\_\_c, Interface Implementation
    - VlocityAction\_\_c, Vloicty Action
    - VlocityStateModelVersion\_\_c, Vloicty State Version
    - VlocityStateModel\_\_c, Vlocity State Model
    - VlocityStateTransition\_\_c, Vlocity State Transition
    - VlocityState\_\_c, Vloicty State