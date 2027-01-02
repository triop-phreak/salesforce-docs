---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8678844d295cc87f4b5118d2fd8c9d9c73e26d7fdfaaf144e658ebe2e897f2d2
title: Coverage Requirement Discovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-coverage-requirement-discovery-data-model-intro.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-coverage-requirement-discovery-data-model-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18967e5875cd0d5fb4dad73f6c60020266e7a33489d4fb63914bcf5b7d14a079
products:
  - Health
---

# Coverage Requirement Discovery

Payer organizations in the healthcare industry can use the FHIR-aligned Coverage Requirement Discovery (CRD) data model to help providers access member and coverage-related information in real time, directly from their Electronic Health Records (EHR) system. The automation of coverage requirement discovery reduces time spent on administrative tasks, improves the chances of coverage approval, and helps in reducing human errors.

|Required Editions|
|-----------------|
|Available in: **Enterprise** and **Unlimited** editions of Health Cloud|

When a provider submits a coverage requirement discovery request, you can use the CRD data model to validate the member and their coverage, assess the need for pre-authorization, and check the required documentation.

Coverage Requirement Discovery objects are available to users with the Hls Clinical Decision Support permission set.

![Coverage Requirement Discovery Diagram](https://developer.salesforce.com/media/health-cloud-dev-guide/sforce_hc_crd_erd.png)

-   **[ServiceInfoRequestDetail](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforequestdetail.md)**  


    Represents additional details about a service information request, such as the detail type and detail code. This object is available in API version 63.0 and later.

-   **[ServiceInformationRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinformationrequest.md)**  


    Represents information about a service information request, such as the date and time when the request was submitted and the type of service requested. This object is available in API version 63.0 and later.

-   **[ServiceInformationResponse](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinformationresponse.md)**  


    Represents a response to a service information request. This object is available in API version 63.0 and later.

-   **[ServiceInfoResponseAction](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforesponseaction.md)**  


    Represents actions to be performed as suggested by a service information response. This object is available in API version 63.0 and later.

-   **[ServiceInfoResponseCoverage](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforesponsecoverage.md)**  


    Represents coverage details about a service information response. For example, if additional information or documentation is required for the coverage to be provided. This object is available in API version 63.0 and later.

-   **[SvcInfoRespCoverageDetail](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-svcinforespcoveragedetail.md)**  


    Represents additional coverage details about a service information response.  This object is available in API version 63.0 and later.

-   **[ServiceInfoRespOvrideOpt](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforespovrideopt.md)**  


    Represents the possible reasons for overriding a service information response. This object is available in API version 63.0 and later.

-   **[ServiceInfoRespResourceUrl](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforespresourceurl.md)**  


    Represents the URLs of resources relevant to a service information response. This object is available in API version 63.0 and later.

-   **[ServiceInfoRespSuggestion](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforespsuggestion.md)**  


    Represents suggestions in a service information response. For example, suggesting a change in medication dosage. This object is available in API version 63.0 and later.

-   **[SvcInfoRelatedQuestionnaire](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-svcinforelatedquestionnaire.md)**  


    Represents the questionnaire associated with a service information request or service information response coverage. This object is available in API version 63.0 and later.


