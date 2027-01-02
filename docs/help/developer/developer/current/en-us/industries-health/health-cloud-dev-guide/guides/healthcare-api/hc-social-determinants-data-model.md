---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52748d0f117e90435d0fc480894260d79c580c7fdc9ff9674086569758aef171
title: Social Determinants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-social-determinants-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-social-determinants-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84a9556050d7b0e7d48c7245d0afb20efa7b496df47a6f76688084f891ef6274
products:
  - Health
---

# Social Determinants

The social determinants data model represents the barriers, health determinants, and interventions for a patient or member. Available in API version 45.0 and later.

You must have the Health Cloud managed package installed in your org to add the social determinants data model.

The social determinants standard objects are visible to users with the Health Cloud and the Health Cloud Platform permission set licenses and the Health Cloud Permission Set License and Health Cloud Social Determinants permission sets.

![Social determinants entity-relationship diagram](https://developer.salesforce.com/media/shared/social_determinants_ERD.png)

-   **[CareBarrier](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carebarrier.md)**  


    Represents the circumstances or obstacles affecting a patient or member. Available in API version 45.0 and later.

-   **[CareBarrierDeterminant](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carebarrierdeterminant.md)**  


    Represents the relationship of a barrier to a determinant for a patient or member. Available in API version 45.0 and later.

-   **[CareBarrierType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carebarriertype.md)**  


    Represents the standard, defined list of barriers maintained by an organization. Available in API version 45.0 and later.

-   **[CareDeterminant](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-caredeterminant.md)**  


    Represents the determinants of health for a patient such as availability of safe housing, adequate employment, or local food markets. Available in API version 45.0 and later.

-   **[CareDeterminantType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-caredeterminanttype.md)**  


    Represents the standard, defined list of determinants of health maintained by an organization, including the domain and type. Available in API version 45.0 and later.

-   **[CareInterventionType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-careinterventiontype.md)**  


    Represents the standard, defined list of interventions maintained by an organization. Available in API version 45.0 and later.


**See Also**  


-   [*Salesforce Help*: Social Determinants of Health](https://help.salesforce.com/s/articleView?id=ind.landing_social_determinants.htm)

