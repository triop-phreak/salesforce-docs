---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e405bfbc248b70e4d63ca74e253cdc27dacb1f4cb120a1158f16370c175bc24
title: Pharmacy Benefits Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-pharmacy-benefits-verification-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-pharmacy-benefits-verification-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80b5648aed9e00b408c01b173c72a4bfdba28a26bf37794bc3a75d812c3b7948
products:
  - Health
---

# Pharmacy Benefits Verification

Pharmacy Benefits Verification uses a data model that’s FHIR-CARIN and NCPDP aligned to store its data and make it interoperable. The pharmacy benefits verification data model supports drug manufacturers, providers, pharmacists, and healthcare organizations in determining pharmacy benefits coverage for the medications prescribed to the patients under a care program.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

The pharmacy benefits verification objects are available to users with the Health Cloud Foundation and Manage Pharmacy Benefits Verification permission set. Available in API version 61.0 and later.

![Pharmacy Benefit Verification Entity Relationship Diagram](https://developer.salesforce.com/media/shared/hc_pharmacy_benefits_verification_erd.png)

To view a larger version, right-click or control-click the image and select **Open Image in New Tab**.

-   **[CareBenefitVerifyRequest for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-carebenefitverifyrequest.md)**  


    Request for verification of benefits.

-   **[CareProgram for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-careprogram.md)**  


    Represents a set of activities, such as a patient therapy, financial assistance, education, wellness, or fitness plan, offered to participants by an employer or insurer.

-   **[CareProgramEnrollee for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-careprogramenrollee.md)**  


    Represents a participant enrolled in a care program.

-   **[CareProgramProduct for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-careprogramproduct.md)**  


    Represents the affiliation between a care program and a care program product, care program provider, or both.

-   **[CoverageBenefit for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-coveragebenefit.md)**  


    Represents the benefits provided to a covered member by a purchaser’s plan.

-   **[CoverageBenefitItem for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-coveragebenefititem.md)**  


    Represents a service covered by the insurance plan.

-   **[CoverageBenefitItemLimit for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-coveragebenefititemlimit.md)**  


    Represents expenditures, limits, coverage levels, eligibility, and exclusions for a specific benefit.

-   **[HealthcareProvider for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-healthcareprovider.md)**  


    Represents business-level details about the healthcare organization or the practitioner.

-   **[Medication for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-medication.md)**  


    Represents detailed information about different medications.

-   **[MedicationRequest for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-medicationrequest.md)**  


    Represents a request or order for the supply of medication, along with information about how it should be administered.

-   **[MemberPlan for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-memberplan.md)**  


    Represents details about the insurance coverage for a member or subscriber.

-   **[PurchaserPlan for Pharmacy Benefits Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-pbv-objects-purchaserplan.md)**  


    Represents the payer plan that a purchaser makes available to its members and members’ dependents.

-   **[UnitOfMeasure](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-unitofmeasure.md)**  


    Represents the unit of measures for care metrics and care observations. This object is available in API version 49.0 and later.


