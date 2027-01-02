---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71b499fc95dade609802d532c8128ac43d754c65c1f912d7a784c735110a4bbd
title: Other Managed Package Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-mapping-workaround-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-mapping-workaround-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c57106eb1bf5a00fe40ce8ddcc83e8bd320201469386117b43b605ca9dc7c33d
products:
  - Health
---

# Other Managed Package Objects

The Health Cloud managed package has certain objects which don't have a direct counterpart in the core Saleforce platform. However, the functionality of some of these objects are either not required in the platform or can be achieved with the help of certain platform features.

## Package Objects Not Required in the Platform

Here's a list of managed package objects that aren't required in the platform.

-   CardView_Dropdown
-   CommunityProfileName
-   CustomFieldSets
-   CustomLabelConfig
-   EhrCarePlanConcern
-   EhrCarePlanParticipant
-   FilterColumn
-   FilterCondition
-   FilterCriterion
-   HcFlexibleCarePlanTabs
-   HcHelpTray
-   HCPlatformEvent
-   HealthCloudFeatureToggle
-   HealthCloudSetting
-   HL7ParserMapping
-   HousingAssessment
-   JobFlowDataMapping
-   LabelConfig
-   Lead
-   LeadConvertedStatusMapping
-   LeadReferralRecordType
-   Opportunity
-   OpportunityReferralRecordType
-   Patient_Task_Assignment_Queue
-   ServiceOrchestrationSetting
-   SourceSystemLogoMapping
-   StatusGroupConfig
-   TaskGroups
-   User

## Package Objects with Workaround in the Platform

Here's a list of managed package objects that don't have a counterpart in the platform but might be required for certain functionality. Review the workaround recommendations to identify how to migrate your data from the package to the core.

|Package Object|Workaround|
|--------------|----------|
|AssessmentSchedulingSettings|Use Discovery Framework and Salesforce Scheduler. Review the [AssessmentConfiguration](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/tooling_api_objects_assessmentconfiguration.htm) object in the platform.<br/>For more information, see [Set Up Assessments and Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_assessments_and_recommendations.htm&type=5), [Assessments](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&type=5), and [Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_overview.htm&type=5).|
|CarePlanRecordType|Use [Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management.htm&type=5). The setup of Integrated Care Management covers the creation of care plan record types.|
|Clinical_Assessment_Response|Use Discovery Framework. Review the [AssessmentQuestionResponse](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_assessmentquestionresponse.htm) object in the platform.<br/>For more information, see [Set Up Assessments and Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_assessments_and_recommendations.htm&type=5) and [Assessments](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&type=5).|
|Clinical_Assessment_Setting|Use Discovery Framework. Review the [AssessmentConfiguration](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/tooling_api_objects_assessmentconfiguration.htm) object in the platform.<br/>For more information, see [Set Up Assessments and Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_assessments_and_recommendations.htm&type=5) and [Assessments](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&type=5).|
|CrossObjectRelationship|Use [Group Membership](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&type=5) in the platform.|
|EhrPractitionerIdentity|Use the [HealthcareProvider](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_healthcareprovider.htm) and [Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_Identifier.htm) objects. For more information, see the FHIR mapping for [Practitioner](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_practitioner.htm) and [Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_Identifier.htm).|
|EhrVirtualDevice|Use the [CareRegisteredDevice](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_careregistereddevice.htm) object. For more information, see the FHIR mapping for [Device](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_device.htm).|
|EhrVirtualDeviceChannel|Use the [CareRegisteredDevice](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_careregistereddevice.htm) object. For more information, see the FHIR mapping for [Device](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_device.htm).|
|HL7Settings|Use the [Clinical data model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm).|
|PatientCardViewConfiguration|Use [Advanced Patient Card](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_patient_card.htm&type=5).|
|Task|Use Integrated Care Management's care plan templates that cover tasks and action plan templates. For more information, see [Integrated Care management](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management.htm&type=5) and [Care Plan Templates](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_create_care_plan_with_templates.htm&type=5).|
|TimelineViewConfiguration|Use [Enhanced Timeline](https://help.salesforce.com/s/articleView?id=ind.hc_timeline_client_information.htm&type=5).|
|UsePersonAccount|[Set up patients and providers using Person Accounts](https://help.salesforce.com/s/articleView?id=ind.admin_person_account_overview.htm&type=5).|

