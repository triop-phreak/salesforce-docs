---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e32cd96d5dec44de2b3c0a00f492634b4e874f1e6cb673abc051b2a0efa90791
title: Salesforce Contracts Metadata API Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/metadata-apis/clm-metadata-api-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/clm-metadata-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b44270bc92607a269cfd8aeff2cd473f91216c3cc75bc826873c1dee79ff64cd
products:
  - Salesforce Contracts
---

# Salesforce Contracts Metadata API Types

Metadata API enables you to access some types and feature settings that you can customize in the user interface. For more information about Metadata API and to find a complete reference of existing metadata types, see **[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/)**.

-   **[ClauseCatgConfiguration](https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-clausecatgconfiguration.md)**  


    Represents the configuration about the library category that can be used by a user in their response document.

-   **[ContextUseCaseMapping](https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-contextusecasemapping.md)**  


    Represents the setup object that stores configuration details for the context service for Salesforce Contracts.

-   **[ContractType](https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-contracttype.md)**  


    A contract type is used to group contracts so that they exhibit similar characteristics. For example, the lifecycle states, the people who access, the templates and clauses used. This type extends the Metadata metadata type and inherits its `fullName` field.

-   **[DocumentTemplate](https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-documenttemplate.md)**  


    Represents the document template definitions that enable dynamic document generation from templates within Salesforce organizations.

-   **[ESignatureConfig](https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-esignatureconfig.md)**  


    Represents the settings for integrating with external eSignature providers.

-   **[ESignatureEnvelopeConfig](https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-esignatureenvelopeconfig.md)**  


    Represents the notification-specific settings for integrating with external eSignature providers.

-   **[ExternalDocStorageConfig](https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-externaldocstorageconfig.md)**  


    Represents configuration, which admin makes in setup to specify the drive, path, and named credential to be used for storing documents on external drives.

-   **[Flow for Salesforce Contracts](https://developer.salesforce.com/docs/revenue/clm-developer/guide/clm-flow-metadata-api.md)**  


    Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.


**See Also**  


-   [*Metadata API Developer Guide*: Understanding Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)

