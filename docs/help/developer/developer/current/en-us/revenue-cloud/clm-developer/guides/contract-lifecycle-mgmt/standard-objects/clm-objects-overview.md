---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ebaade7b04bdd2b075a3d59e64c9f5b66f9184ffb6979f50f818ebbb6e8bf8b
title: Salesforce Contracts Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/clm-objects-overview.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/clm-objects-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bdeee003aab321205a9d12fac5986b84db91ed991b097b9e101fd9e3d15563f
products:
  - Salesforce Contracts
---

# Salesforce Contracts Standard Objects

Use standard objects to work with the Salesforce Contracts application.

-   **[ClauseCatgConfiguration](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-clausecatgconfiguration.md)**  


    Represents the configuration about the clause category that can be used in a response document by the user.

-   **[ContextUseCaseMapping](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contextusecasemapping.md)**  


    Represents the setup configuration details such as the context definition and mapping definitions used to invoke context service APIs. This object is available in API version 61.0 and later.

-   **[ContractDocumentReview](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contractdocumentreview.md)**  


    Represents the review process-related details, such as the reference object type and review status.  This object is available in API version 58.0 and later.

-   **[ContractDocumentVersion](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contractdocumentversion.md)**  


    Tracks contract document versions through contract lifecycle stages. This object is available in API version 56.0 and later.

-   **[ContractDocVerContentDoc](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contractdocvercontentdoc.md)**  


    Associates a contract document version with a content document. This object is available in API version 56.0 and later.

-   **[ContractDocVersionSection](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contractdocversionsection.md)**  


    Tracks contract document sections through contract lifecycle stages. This object is available in API version 56.0 and later.

-   **[ContractExtractionResult](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contractextractionresult.md)**  


    Represents contract-specific data extracted by the Contracts AI from an uploaded PDF that's ready for review. For example, account name, owner, start date, contract name, contract record type, contract term, and clauses. Before contract record creation, users can access, review, and modify the temporarily stored information. This object is available in API version 60.0 and later.

-   **[ContractType](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contracttype.md)**  


    A sub type that groups contracts with similar characteristics, such as lifecycle states, permissions, and templates and clauses used. This object is available in API version 56.0 and later.

-   **[ContractTypeConfig](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contracttypeconfig.md)**  


    The settings that define the characteristics and behavior of all contracts of that type. This object is available in API version 56.0 and later.

-   **[DocGenerationBatchProcess](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-docgenerationbatchprocess.md)**  


    Represents a grouping of document generation requests associated with the batch document generation ID. Only one batch document generation request can be processed at a time. To create a new batch document generation record, pause or cancel the current record. This object is available in API version 58.0 and later.

-   **[DocGenBtchStsChgEvent](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-docgenbtchstschgevent.md)**  


    Represents the change in the status of the batch document generation request. A batch document generation request groups multiple document generation requests by associating the individual requests with a batch document generation ID. This object is available in API version 62.0 and later.

-   **[DocGenProcStsChgEvent](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-docgenprocstschgevent.md)**  


    Represents the change in status of a document generation request. This object is available in API version 62.0 and later.

-   **[DocumentAuthoredContent](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentauthoredcontent.md)**  


    Represents the metadata of the content within the content boundary of a document such as a template or contract document. You can store metadata details of the marked clauses and sections in Salesforce with the document authored content.  This object is available in API version 58.0 and later.

-   **[DocumentClause](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentclause.md)**  


    Represents a clause that can be associated with multiple documents.

-   **[DocumentClauseContentToken](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentclausecontenttoken.md)**  


    Represents a token used in document clause content. Supported token types include merge tokens, which are resolved at run time, and placeholder tokens, which are provided at run time. This object is available in API version 68.0 and later.

-   **[DocumentClauseSet](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentclauseset.md)**  


    Represents a grouping for clauses, which can hold multiple variations of the same clause such as main clause and alternate pre-approved clauses based on language.

-   **[DocumentEnvelope](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentenvelope.md)**  


    The container for a document that is routed for signatures. This object is available in API version 56.0 and later.

-   **[DocumentGenerationProcess](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentgenerationprocess.md)**  


    Supports server-side document generation requests and responses. This object is available in API version 56.0 and later.

-   **[DocumentGenerationSetting](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentgenerationsetting.md)**  


    Represents an org's settings for automatic document generation from templates. This object is available in API version 54.0 and later.

-   **[DocumentPlaybook](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentplaybook.md)**  


    Represents a set of guidelines used to standardize how a contract is authored, reviewed, and negotiated. This object is available in API version 68.0 and later.

-   **[DocumentPlaybookAssignment](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentplaybookassignment.md)**  


    Represents the assignment of a document playbook to a specific object and record type. This object is available in API version 68.0 and later.

-   **[DocumentPlaybookVersion](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentplaybookversion.md)**  


    Tracks the playbook versions through content updates and revisions. This object is available in API version 68.0 and later.

-   **[DocumentTemplate](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documenttemplate.md)**  


    Represents information about dynamic document generation. This object is available in API version 56.0 and later.

-   **[DocumentTemplateConfig](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documenttemplateconfig.md)**  


    Represents the shadow object that supports migration of document templates between environments. The Developer field in the shadow object references the UniqueName field in the document template object and is used to retrieve the document template details. For internal use only. This object is available in API version 58.0 and later.

-   **[DocumentTemplateSection](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documenttemplatesection.md)**  


    Represents a section in a document template. A document template section can be a clause, image, context, embedded template, or signature. This object is available in API version 52.0 and later.

-   **[ESignatureConfig](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-esignatureconfig.md)**  


    The settings for integrating with external eSignature providers. This object is available in API version 56.0 and later.

-   **[ESignatureEnvelopeConfig](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-esignatureenvelopeconfig.md)**  


    The notification-specific settings for integrating with external eSignature providers. This object is available in API version 56.0 and later.

-   **[ExternalDocStorageConfig](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-externaldocstorageconfig.md)**  


    Represents a collection of fields to configure the external document storage for an object. It includes details such as location, path, and named credentials. For example, OneDrive is defined as an External Document Storage and is associated with the Salesforce Contract object.

-   **[GeneratedDocumentSection](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-generateddocumentsection.md)**  


    Represents a section of a generated document.  This object is available in API version 60.0 and later.

-   **[ObjectStateActionDefinition](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-objectstateactiondefinition.md)**  


    Represents the link between the object state definition and object state transition based on a defined action.

-   **[ObjectStateTransitionAction](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-objectstatetransitionaction.md)**  


    Represents a junction between object state transition and object state action definition. State transition determines the valid transition of an object from one state to another and the state action determines which action triggers which state transition.

-   **[Obligation](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-obligation.md)**  


    Represents an obligation between parties to fulfill agreed conditions, such as contractual commitments. The obligation commitment assists with a strategy to achieve the desired outcome within a set timeframe and reduce risk with compliance tracking. For example, payment due dates, contract terms, renewals. This object is available in API version 59.0 and later.

-   **[QuoteClause](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-quoteclause.md)**  


    Represents a clause associated with a quote. The content is copied from a source document clause, so updates to the quote clause remain independent of the source clause. This object is available in API version 68.0 and later.

-   **[SalesContractLine](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-salescontractline.md)**  


    Stores a contract's product information, including price, quantity, and components covered. This object is available in API version 56.0 and later.

-   **[UserEsignVendorIdentifier](https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-useresignvendoridentifier.md)**  


    Used for integrating eSignature users. This object is available in API version 56.0 and later.


**See Also**  


-   [*Object Reference for the Salesforce Platform*: Overview of Salesforce Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)
-   [*SOAP API Developer Guide*: Introduction to SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

