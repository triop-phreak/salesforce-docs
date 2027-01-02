---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10284470a882444833185eedc5ac2f2eb75b9ce6e0b640403bfa21a913168436
title: Financial Assistance Program
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-financial-assistance-program-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-financial-assistance-program-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e782919a6fec2e0e07c045ff8f8b44fa488b2b4186936b63bcb892b0f3d50c56
products:
  - Health
---

# Financial Assistance Program

The financial assistance program data model helps health and life sciences organizations implement several financial assistance programs for eligible patients to receive assistance with their out of pocket medical expenses.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Life Sciences or Health Cloud|

The financial assistance program objects are available to users with Health Cloud Starter (for Life Sciences Cloud) or Health Cloud Foundation (for Health Cloud) and the Manage Financial Assistance Program permission set. The objects are available in API version 61.0 and later.

![images/hc_financial_assistance_program_erd.png](https://developer.salesforce.com/media/shared/hc_financial_assistance_program_erd.png)

-   **[Applicant](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/lsc-sforce-api-objects-applicant.md)**  


    Specify the care program enrollee represented as an applicant. This object is available in API version 59.0 and later.

-   **[Benefit](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/lsc-sforce-api-objects-benefit.md)**  


    Represents information about benefits associated with the financial assistance program. Benefits are mapped to the members based on the program rules. This object is available in API version 51.0 and later.

-   **[BenefitType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/lsc-sforce-api-objects-benefittype.md)**  


    Represents information about the type of benefits, such as Financial Assistance Program, available to the care program enrollee. This object is available in API version 51.0 and later.

-   **[CareProgramAssistance](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-careprogramassistance.md)**  


    Represents a junction between Care Program and Program objects. This object is available in API version 61.0 and later.

-   **[ProgramEnrollment](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/lsc-sforce-api-objects-programenrollment.md)**  


    Represents details of enrollment for benefits in a program. This object is available in API version 57.0 and later.

-   **[ProgramEnrlEligibilityCrit](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-programenrleligibilitycrit.md)**  


    Represents a junction between Program and Enrollment Eligibility Criteria objects. This object is available in API version 61.0 and later.

-   **[ProgramRecommendationRule](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-programrecommendationrule.md)**  


    Represents the eligibility criteria and recommendation for a program. This object is available in API version 61.0 and later.


