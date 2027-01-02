---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b903854698a9bd0e237efdfcf8cae742099a1ef2d586a3cab37784d561965ba
title: Provider Network Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-pnm-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-pnm-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c46cf69d3d5e2adcc5bea5d30f9b40eefee085b2aa9f9ded9f7110168e433ce
products:
  - Health
---

# Provider Network Management

Provider Network Management allows health insurance companies to bring providers into their network and helps members or patients find care that fits their needs. It provides objects for managing provider networks and contract payment agreement terms.

|Required Editions|
|-----------------|
|Available in: **Enterprise** and **Unlimited** Editions|

To use all the objects in Provider Network Management, you must have the Health Cloud Provider Network Management Add On license as well as the Health Cloud Platform license. Assign the Health Cloud Foundation permission set and the Provider Network Management permission set to your users.

## Provider Network Management

![Diagram showing the relationship between provider network contract objects](https://developer.salesforce.com/media/health-cloud-dev-guide/healthcloud_providernetworkcontractmgmt_erd.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/provider-network-contract-management.html).

-   **[Access to Provider Network Management](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-provider-data-model-permissions.md)**  


    The provider network management standard objects are available to users with the Health Cloud Platform and Provider Network Management permission set licenses and the Health Foundation permission set.

-   **[ApplicationCase](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-applicationcase.md)**  


    This junction object stores a relationship between Case and IndividualApplication. This object is available in API version 52.0 and later with the Provider Network Management permission set license.

-   **[IndividualApplication](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-individualapplication-hc.md)**  


    Represents an application form submitted by an individual. Available with the Provider Network Management permission set license.

-   **[InsurancePolicy](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-insurancepolicy.md)**  


    Represents a type of insurance policy. Available with the Provider Network Management permission set license.

-   **[BundledCareFeeAgreement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-bundledcarefeeagreement.md)**  


    Specifies the payment terms for contracts of Bundled Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[CapitationCareFeeAgreement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-capitationcarefeeagreement.md)**  


    Specifies the payment terms for contracts of Capitation Care Fee Agreement type. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[CareFeeScheduleItem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carefeescheduleitem.md)**  


    Stores procedure level fees for a fee schedule definition. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[CaseRelatedFile](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-caserelatedfile.md)**  


    Represents the details of a file attached to a case, such as file properties, file processing details, and other additional relevant information. This object is available in API version 62.0 and later.

-   **[CategorizedCareFeeAgreement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-categorizedcarefeeagreement.md)**  


    Specifies the payment terms for contracts of Categorized Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[ContractPaymentAgreement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-contractpaymentagreement.md)**  


    Stores information about the contract payment agreement associated with a contract. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[FeeScheduleDefinition](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-feescheduledefinition.md)**  


    Stores fee schedule information for contracts of Standard Care Fee Agreement types. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[PercentileBsdCareFeeAgreement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-percentilebsdcarefeeagreement.md)**  


    Specifies the payment terms for contracts of Percentile Based Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[ProviderNetworkContract](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-providernetworkcontract.md)**  


    Represents a provider and a network bound together by a contract. This object is available in API version 53.0 and later with the Provider Network Management permission set license.

-   **[ProviderNetworkTier](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-providernetworktier.md)**  


    Represents unique tiers for each provider network. This object is available in API version 53.0 and later with the Provider Network Management permission set license.

-   **[PreventiveCareAgreement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-preventivecareagreement.md)**  


    Specifies the payment terms for contracts of Preventive Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[SharedSavingPaymentAgreement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-sharedsavingpaymentagreement.md)**  


    Specifies the payment terms for contracts of Shared Saving Payment Agreement type. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

-   **[StandardCareFeeAgreement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-standardcarefeeagreement.md)**  


    Specifies the payment terms for contracts of Standard Care Fee Agreement type. This object is available in API version 54.0 and later with the Provider Network Management permission set license.


**See Also**  


-   [Health Cloud Administrator Guide: Provider Network Management](https://help.salesforce.com/s/articleView?id=ind.landing_provider_network_mgmt.htm&type=5)

