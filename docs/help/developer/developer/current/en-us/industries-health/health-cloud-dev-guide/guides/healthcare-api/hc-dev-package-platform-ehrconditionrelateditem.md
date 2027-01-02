---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6276ce3a291b991e29069529a00b0cd1252a5641afa22667c679065c2642fb3
title: Field Mapping for EhrConditionRelatedItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-ehrconditionrelateditem.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrconditionrelateditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e251fce6322da504e7d3097aca768e022cfddafc6d77d5b743af93494718c43
products:
  - Health
---

# Field Mapping for EhrConditionRelatedItem

Fields in the EhrConditionRelatedItem object on the Health Cloud managed package map to the fields in the HealthCondition, PatientImmunization, Identifier, and MedicationStatement objects in the platform. When you plan to migrate data from the EhrConditionRelatedItem object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|CodeLabel__c|Text|[HealthCondition​.Condition​CodeId](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_HealthCondition.htm)|Lookup(CodeSet​Bundle)|
|CodeSystem__c|Text|[HealthCondition​.Condition​CodeId](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_HealthCondition.htm)|Lookup(CodeSet​Bundle)|
|Code__c|Text|[HealthCondition​.Condition​CodeId](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_HealthCondition.htm)|Lookup(CodeSet​Bundle)|
|Condition__c|Lookup(EhrCondition__c)|[HealthCondition](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_HealthCondition.htm) and [HealthConditionDetail](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_healthconditiondetail.htm)|Object|
|IsRestricted__c|Checkbox|N/A|N/A|
|IsVisibleOnPatientCard__c|Formula|N/A|N/A|
|MedicationStatement__c|Lookup(MedicationStatement__c)|[MedicationStatement](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_MedicationStatement.htm)|Object|
|Notes__c|LongTextArea|[AuthorNote](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_authornote.htm)|Object|
|SourceSystemModified__c|DateTime|[Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_Identifier.htm)|Object|
|TargetCondition__c|Lookup(EHRCondition__c)|N/A|N/A|
|TargetDetail__c|LongTextArea|N/A|N/A|
|TargetImmunization__c|Lookup(EhrImmunization__c)|[Patient Immunization](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_PatientImmunization.htm)|Object|
|SourceSystem__c|Text|[Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_Identifier.htm)|Object|

