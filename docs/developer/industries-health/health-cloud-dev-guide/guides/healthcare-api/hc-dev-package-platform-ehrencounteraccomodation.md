---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3eb3699a9124a6f524e8ae1b4c94929ffc7b99b41b51b6fb4c4ee0a10cb4564e
title: Field Mapping for EhrEncounterAccomodation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-ehrencounteraccomodation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrencounteraccomodation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 199e561d214058d336043a29a0bdbf3f30f03400361b44b321209ddb86f1ab7c
products:
  - Health
---

# Field Mapping for EhrEncounterAccomodation

Fields in the EhrEncounterAccomodation object on the Health Cloud managed package map to the fields in the ClinicalEncounterFacility and Identifier objects in the platform. When you plan to migrate data from the EhrEncounterAccomodation object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Bed__c|Text|ClinicalEncounterFacility.FacilityId|Lookup(Healthcare Facility)|
|Encounter__c|Lookup(EhrEncounter__c)|ClinicalEncounterFacility.ClinicalEncounterId|Lookup(ClinicalEncounter)|
|IsRestricted__c|Checkbox|N/A|N/A|
|IsVisibleOnPatientCard__c|Checkbox|N/A|N/A|
|Period__c|Text|ClinicalEncounterFacility.StartDate and ClinicalEncounterFacility.EndDate|DateTime|
|SourceSystemModified__c|DateTime|[Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_Identifier.htm)|Object|
|SourceSystem__c|Text|[Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_Identifier.htm)|Object|

