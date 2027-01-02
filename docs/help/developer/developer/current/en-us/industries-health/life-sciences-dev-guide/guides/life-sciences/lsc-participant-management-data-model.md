---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b68c148feaf1c558084dd15dc51b30fc04038b0ec17f75d6e3247382c415a31
title: Participant Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-participant-management-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-participant-management-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb9de58b6e79a6d4eae8632e24c9ff6d755a773244b37c713a9b2a51a865c84c
products:
  - Life Sciences
---

# Participant Management

Participant Management data model helps you to streamline the recruitment and enrollment processes in clinical trials with advanced digital solutions. With this data model, you can store clinical trial data representing care programs and research studies. It’s USCDI and FHIR R4-aligned, which helps with your system's interoperability and compliance while managing participant data efficiently.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Life Sciences or Health Cloud|

Participant data in clinical trials is essential in the Life Sciences industry as it helps you track and manage participants' enrollment journey. This data model is your key to collecting information on participants and monitoring the effectiveness and safety of clinical trials.

The Participant Management data model allows you to store clinical trial data representing care program management and research studies. Participant Management uses Care Program Management objects to improve patient outcomes. It also uses the Discovery Framework objects to build more complex prescreening assessment forms and questions to check participants' eligibility. To learn more about Care Program Management objects and Discovery Framework objects, refer [Care Program Management](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/hc_care_program_data_model.htm) and [Discovery Framework Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.250.0.industries_reference.meta/industries_reference/discovery_framework_standard_objects.htm).

Participant Management also reuses some of the standard Salesforce objects to digitize the Consent Management flow. You can add consent documents to clinical trials by associating them with the related care program and defining their data use purpose. To learn more about the standard objects used for e-consents, refer [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

The participant management objects are available to users with Health Cloud Starter and the Participant Enrollment Add-On license. Available in API version 61.0 and later.

![Participant Management entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_participant_management_erd.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/participant-management.html).

To learn more about the standard objects used in this data model, refer [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

