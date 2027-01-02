---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ac23a9a487436d43234686e93bead3495420a52653f88e8cdb5f91e44d00480
title: Claims (Managed Package Feature)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-claims-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-claims-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7980edc092253fec3b99151652ad59fc0334642ac4ca13f161b1a87a03e35f84
products:
  - Health
---

# Claims (Managed Package Feature)

A claim is information submitted to an individual's health insurance company by an entity providing a service, medication or device.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

**note:** -   The Claims data model depends on an unmanaged package, which itself has a dependency on the Health Cloud mamaged package, which is no longer available. All development in Health Cloud now takes place in the Salesforce Platform.

![Claims data model in the membership entity-relationship diagram](https://developer.salesforce.com/media/health-cloud-dev-guide/HealthCloud_Claims_ERD.png)

-   **[ClaimHeader__x](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-claimheader__x.md)**  


    Contains summary information about the claim, such as the payment amount, specified medications, and billing data.

-   **[ClaimDiagnosisProcedure__x](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-claimdiagnosisprocedure__x.md)**  


    Represents a clinical procedure for which a provider is submitting a claim.

-   **[ClaimProvider__x](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-claimprovider__x.md)**  


    Represents information about a provider of a service, equipment or medication.

-   **[ClaimLine__x](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-claimline__x.md)**  


    Represents a line item in a claim record.

-   **[ClaimDiagnosis__x](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-claimdiagnosis__x.md)**  


    Represents the clinical diagnosis for which the service, equipment, or medication was provided.


**See Also**  


-   [Object Reference for the Salesforce Platform: External Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_external_objects.htm)

