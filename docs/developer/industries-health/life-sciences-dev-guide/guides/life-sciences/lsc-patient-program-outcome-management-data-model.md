---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 762e188e842172db269f8db12cd6095329646a9f8dbc372e2db77f8197e8e29e
title: Patient Program Outcome Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-patient-program-outcome-management-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-patient-program-outcome-management-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9084f10cd67c8c72cbada4d5f9d18b6a41fd3d5194ea53b6a43d549e7f15cdf
products:
  - Life Sciences
---

# Patient Program Outcome Management

Patient Program Outcome Management data model helps you to improve patient and program outcomes by defining and measuring program outcomes, linking patient progress to program outcomes. Program Leads can define outcomes for a care program, and can generate a program and patient outcome summary. Additionally, case agents can generate a patient outcome summary.

{% include "../../../shared/partials/resource-editions.md" %}

Patient Program Outcome Management reuses Care Program Management standard objects to calculate the outcomes at a care program level. To learn more about Care Program Management objects, refer [Care Program Management Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_care_program_data_model.htm).

The patient program outcome management objects are available to users with Health Cloud Starter and Patient Program Outcome Management permission set. Available in API version 61.0 and later.

![Patient Program Outcome Management entity relationship diagram](https://developer.salesforce.com/media/shared/hc_patient_program_outcome_management_erd.png)

To view a larger version, right-click or control-click the image and select **Open Image in New Tab**.

To learn more about the standard objects used in this data model, refer [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).
