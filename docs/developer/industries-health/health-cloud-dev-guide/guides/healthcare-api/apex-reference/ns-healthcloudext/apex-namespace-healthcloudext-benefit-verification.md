---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fd14c6eb9454a1fa98a7cf7fc1f190930f3d25c918011145ba0dc7f0b236441
title: HealthCloudExt Namespace for Benefit Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/apex-namespace-healthcloudext-benefit-verification.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-namespace-healthcloudext-benefit-verification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e11353a328834257887336176c0b9e83d80fdcf846e92d5b98c8b642a713457b
products:
  - Health
---

# HealthCloudExt Namespace for Benefit Verification

The `HealthCloudExt` namespace provides an interface and classes for Health Cloud to integrate with a source electronic health records (EHR) system.

Integrate benefit verification into the end-to-end patient access workflow to help caregivers and patients reduce the time and effort it takes to find out what coverage is available under each patient's health benefits.

The `HealthCloudExt` namespace includes these classes and interface.

-   **[BenefitsItem Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/benefitsitem/apex-class-healthcloudext-benefitsitem.md#benefitsitem-class)**  


    Specific service covered by the insurance plan.

-   **[BenefitsItemLimit Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/benefitsitemlimit/apex-class-healthcloudext-benefitsitemlimit.md#benefitsitemlimit-class)**  


    Services not covered, or expenditures required for coverage.

-   **[BenefitsVerificationRequest Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/benefitsverificationrequest/apex-class-healthcloudext-benefitsverificationrequest.md#benefitsverificationrequest-class)**  


    Request for verification of benefits.

-   **[BenefitsVerificationResponse Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/benefitsverificationresponse/apex-class-healthcloudext-benefitsverificationresponse.md#benefitsverificationresponse-class)**  


    Response for verification of benefits.

-   **[IBenefitsVerificationInterOp Interface](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/ibenefitsverificationinterop/apex-interface-healthcloudext-ibenefitsverificationinterop.md#ibenefitsverificationinterop-interface)**  


    Contains default Apex implementation for verification of benefits.


**See Also**  


-   [Benefits Verification](https://developer.salesforce.com/docs/industries/hc-benefits-verification-data-model.md)

-   [Health Cloud Administration Guide: Connect to a Benefit Verification Service](https://help.salesforce.com/articleView?id=ind.admin_benefit_verification_setup.htm&type=5)

