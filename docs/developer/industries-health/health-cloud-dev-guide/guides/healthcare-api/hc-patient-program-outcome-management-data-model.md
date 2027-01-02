---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea7b417929ba7ad9fda833496b64a9adea989e34477a87ab1a1e4fe661f994dc
title: Patient Program Outcome Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-patient-program-outcome-management-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-patient-program-outcome-management-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea7072188114e13a87294d79a755b2bd469076e025603f0134465301b3aefc48
products:
  - Health
---

# Patient Program Outcome Management

Patient Program Outcome Management data model helps you to improve patient and program outcomes by defining and measuring program outcomes, linking patient progress to program outcomes. Program Leads can define outcomes for a care program, and can generate a program and patient outcome summary. Additionally, case agents can generate a patient outcome summary.

{% include "../../../shared/partials/resource-editions.md" %}

Patient Program Outcome Management reuses Care Program Management standard objects to calculate the outcomes at a care program level. To learn more about Care Program Management objects, refer [Care Program Management Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_care_program_data_model.htm).

The patient program outcome management objects are available to users with Health Cloud Foundation and Patient Program Outcome Management permission set. Available in API version 61.0 and later.

![Patient Program Outcome Management entity relationship diagram](https://developer.salesforce.com/media/shared/hc_patient_program_outcome_management_erd.png)

To view a larger version, right-click or control-click the image and select **Open Image in New Tab**.

- **[CareProgram for Patient Program Outcome Management](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-ppom-objects-careprogram.md)**


    Represents a set of activities, such as a patient therapy, financial assistance, education, wellness, or fitness plan, offered to participants by an employer or insurer.

- **[CareProgramEnrollee for Patient Program Outcome Management](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-ppom-objects-careprogramenrollee.md)**


    Represents a participant enrolled in a care program.

- **[IndicatorAssignment](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-indicatorassignment.md)**


    Represents the assignment of an indicator definition that's used to measure the performance of an outcome or a related activity. This object is available in API version 59.0 and later.

- **[IndicatorDefinition](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-indicatordefinition.md)**


    Represents information about the indicator assignment and the process of measuring and calculating the indicator results. This object is available in API version 59.0 and later.

- **[IndicatorPerformancePeriod](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-indicatorperformanceperiod.md)**


    Represents information about a specified time period including the frequency at which indicator results should be calculated and the baseline value of the indicator. This object is available in API version 59.0 and later.

- **[IndicatorResult](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-indicatorresult.md)**


    Represents the result of an indicator assignment for the specified time period that can be used to track the performance of the indicator. This object is available in API version 59.0 and later.

- **[Outcome](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-outcome.md)**


    Represents information about the expected change in participants that is driven by the organization's activity. This object is available in API version 59.0 and later.

- **[OutcomeActivity](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-outcomeactivity.md)**


    Represents a junction between Outcome and the object that's related to the activity undertaken by an organization to achieve that outcome. This object is available in API version 59.0 and later.

- **[PartyIndicatorResult](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/life-sciences/sforce-api-objects-partyindicatorresult.md)**


    Represents information about a party for which the indicator result is calculated. This object is available in API version 62.0 and later.

- **[TimePeriod](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/shared_objects/sforce-api-objects-timeperiod.md)**


    Represents the time period that's used to calculate the indicator performance and result. This object is available in API version 59.0 and later.
