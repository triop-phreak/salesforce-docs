---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22347d37c172cc823f85fdfb2091019ddb043ab63e23d44d1fc05d49f29ca069
title: Field Mapping for Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-account.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4754f70ad1b0cf9d8f0ce59b7a68cc3906636b9784e8b32a04f114f0f2ec620b
products:
  - Health
---

# Field Mapping for Account

Fields in the Account object on the Health Cloud managed package map to the CarePlan, CareProgramEnrollee, CareBarrier, CoverageBenefitItemLimit, CareTaxonomy, and Identifier objects in the platform. When you plan to migrate data from the Activity object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|Notes|
|----------------------|---------|-----------------------|---------|-----|
|CarePlan__c|Lookup(CarePlan__c)|[CarePlan](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_careplan.htm)|Object|Create a CarePlan record for the patient.|
|Disabled__c|Boolean|PersonDisability|Object|Create a PersonDisability record for the patient.|
|EnrollmentType__c|Picklist|[CareProgramEnrollee](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_careprogramenrollee.htm)|Object|Create a CareProgramEnrollee record for the patient.|
|Institution__c|Boolean|N/A|N/A|N/A|
|LowIncome__c|Boolean|[CareBarrier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_carebarrier.htm)|Object|Create a CareBarrier record of type Low Income for the patient.|
|MedicaidEligibilityStatus__c|Boolean|[CoverageBenefitItemLimit](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_coveragebenefititemlimit.htm?q=eligibility)|Object|Create a CoverageBenefitItemLimit record for the patient.|
|MedicalRecordNumber__c|Text|[Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_Identifier.htm)|Object|Create an Identifier record for the patient with system as EHR and IdValue as MedicalRecordNumber.|
|MedicareEnrollee__c|Picklist|[CareProgramEnrollee](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_careprogramenrollee.htm)|Object|Create a CareProgramEnrollee record for the patient.|
|OREC__c|Picklist|N/A|N/A|N/A|
|PayerType__c|Text|Account|Object|Create a payer account of the required type.|
|SourceSystemId__c|Text|[Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_Identifier.htm)|Object|Create an Identifier record for the account and update the IdValue field.|
|SourceSystem__c|Text|[Identifier](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_Identifier.htm)|Object|Create an Identifier record for the account and update the IssuingAuthorityId field.|
|TaxId__c|Text|[CareTaxonomy](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_caretaxonomy.htm)|Object|Create a CareTaxonomy record.|

