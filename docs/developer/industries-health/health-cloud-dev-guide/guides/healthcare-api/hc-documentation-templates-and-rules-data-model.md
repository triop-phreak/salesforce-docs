---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f6aa9272a831de4526b445f74a8800a9b3f3b7ca0d7e00329b7bc09ef390d03
title: Documentation Templates and Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-documentation-templates-and-rules-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-documentation-templates-and-rules-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bb35a5ab6412e2badd95faf680cccfd82c10eaa28b07a6d149988433664eb53
products:
  - Health
---

# Documentation Templates and Rules

Da Vinci Documentation Templates and Rules (DTR) is a framework under the HL7 FHIR standards that facilitates the exchange of documentation requirements in the healthcare industry. DTR enables the use of standardized templates and rules in the exchange of critical healthcare documentation, ensuring compliance and reducing administrative burden.

|Required Editions|
|-----------------|
|Available in: **Enterprise** and **Unlimited** editions of Health Cloud|

Documentation Templates and Rules uses objects in the Coverage Requirement Discovery (CRD) data model. To learn more about the Coverage Requirement Discovery objects, see [Coverage Requirement Discovery](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_coverage_requirement_discovery_data_model.htm).

Documentation Templates and Rules objects are available to users with the Hls Clinical Decision Support permission set.

![Documentation Templates and Rules Diagram](https://developer.salesforce.com/media/health-cloud-dev-guide/sforce_hc_dtr_erd.png)

-   **[ServiceInfoRequestOperation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforequestoperation.md)**  


    Represents the system operation performed for a service information request such as a session launch or a questionnaire package operation. This object is available in API version 63.0 and later.

-   **[ServiceInfoRqstOpOutcome](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforqstopoutcome.md)**  


    Represents the outcome of a service information request operation. This object is available in API version 63.0 and later.


