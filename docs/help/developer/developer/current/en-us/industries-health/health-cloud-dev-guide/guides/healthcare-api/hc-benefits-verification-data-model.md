---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 663c7eaceabcb5063a1d17f12bd165b0c752457d00981d8d820db3ba58340cdd
title: Benefits Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-benefits-verification-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-benefits-verification-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f03c9f9a562bed7f08b4eb686f93415f7b994b921cab7688e72c934945fe15c
products:
  - Health
---

# Benefits Verification

The benefits verification data model supports providers, payers, and life sciences organizations in determining benefits coverage for services and products provided.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

The benefits verification objects are available to users with the Health Cloud and the Health Cloud Platform permission set licenses and the Health Foundation permission set. Available in API version 53.0 and later.

![Benefit verification entity relationship diagram](https://developer.salesforce.com/media/health-cloud-dev-guide/benefit_verification_erd.png)

-   **[CareBenefitVerifyRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carebenefitverifyrequest.md)**  


    Request for verification of benefits. This object is available in API version 53.0 and later.

-   **[CoverageBenefit](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-coveragebenefit.md)**  


    Represents the benefits provided to a covered member by a purchaser’s plan.

-   **[CoverageBenefitItem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-coveragebenefititem.md)**  


    Specific service covered by the insurance plan. This object is available in API version 53.0 and later.

-   **[CoverageBenefitItemLimit](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-coveragebenefititemlimit.md)**  


    Allows you to track details associated with a specific benefit as it relates to expenditures, limits, coverage levels, eligibility, and exclusion. This object is available in API version 53.0 and later.

-   **[MemberPlan](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-memberplan-bv.md)**  


    Represents details about the insurance coverage for a member or subscriber.

-   **[PurchaserPlan](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-purchaserplan-bv.md)**  


    Represents the payer plan that a purchaser makes available to its members and members’ dependents.


**See Also**  


-   [HealthCloudExt Namespace for Benefit Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-reference/ns-healthcloudext/apex-namespace-healthcloudext-benefit-verification.md)

-   [Health Cloud Administration Guide: Connect to a Benefit Verification Service](https://help.salesforce.com/articleView?id=ind.admin_benefit_verification_setup.htm&type=5)

