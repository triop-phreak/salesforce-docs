---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b88c397a37356b12f8838ad3d77df056ab5b2e6265f0483b3edfa038a94470b
title: Care Program Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-care-program-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-care-program-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cca86f7c26e7aebbb44bf2793d0fc551fa39d0e02ea061d7af40b481c305dcf0
products:
  - Life Sciences
---

# Care Program Management

Drive increased adherence and improve patient outcomes using the care program management data model. Now you can enroll and manage patients to achieve the maximum impact of your programs.

The program management data model represents the entire picture of a program—from products and providers to enrollment eligibility of the enrollee. Available in API version 46.0 and later.

![Care Program entity-relationship diagram](https://developer.salesforce.com/media/shared/V3_Care_Program_ERD.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/care-program-management.html).

To learn more about the standard objects used in this data model, refer [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

-   **[CarePgmProvHealthcareProvider](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carepgmprovhealthcareprovider.md)**  


    Represents a junction object identifying the primary healthcare professional associated with a care program provider and to look up all healthcare professionals for care program providers.  This object is available in API version 49.0 and later.

-   **[CareProgram](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogram.md)**  


    Represents a set of activities, such as a patient therapy, financial assistance, education, wellness, or fitness plan, offered to participants by an employer or insurer.

-   **[CareProgramCampaign](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramcampaign.md)**  


    Represents a relationship between the Care Program object and the Campaign object. This junction object enables admins to associate one or more campaigns to a program.

-   **[CareProgramEligibilityRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogrameligibilityrule.md)**  


    Represents a rule defining the criteria for patient care program enrollment eligibility. This entity creates an association between Care Program and an Enrollment Eligibility Criteria.

-   **[CareProgramEnrollee](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramenrollee.md)**  


    Represents a participant enrolled in a care program.

-   **[CareProgramEnrolleeProduct](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramenrolleeproduct.md)**  


    Represents the affiliation between a care program enrollee and a care program product, a care program provider, or both.

-   **[CareProgramEnrollmentCard](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramenrollmentcard.md)**  


    Represents a care program membership card that includes a membership number or enrollment code.

-   **[CareProgramGoal](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramgoal.md)**  


    Represents a business or clinical goal related to a care program.

-   **[CareProgramProduct](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramproduct.md)**  


    Represents the affiliation between a care program and a care program product, care program provider, or both.

-   **[CareProgramProvider](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramprovider.md)**  


    Represents a business account that is the service provider for a care program product.

-   **[CareProgramTeamMember](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramteammember.md)**  


    Represents a person who delivers services under a program, such as a program manager or care coordinator.

-   **[CareRegisteredDevice](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careregistereddevice.md)**  


    Represents a device or device registration information for a patient or a care program enrollee. This object is available in API version 49.0 and later.

-   **[CareSystemFieldMapping](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-caresystemfieldmapping.md)**  


    Represents a mapping from source system fields to Salesforce target entities and attributes.

-   **[EnrollmentEligibilityCriteria](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-enrollmenteligibilitycriteria.md)**  


    Represents criteria that define patient enrollment eligibility for one or more care programs.


**See Also**  


-   [Care Program Enrollments (POST)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-careprogram-enrollment-intro.md)

