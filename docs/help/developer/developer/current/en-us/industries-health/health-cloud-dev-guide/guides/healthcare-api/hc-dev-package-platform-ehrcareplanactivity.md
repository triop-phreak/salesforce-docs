---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7eeddf85843f5adc08bc94292c712a036110ddabc98dc9d6ba18d191b50fe0de
title: Field Mapping for EHRCarePlanActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-ehrcareplanactivity.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrcareplanactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b2b70934fc1d908b03bacf96de57d3286c99100af8f4d9a3d60b0bec0d81147
products:
  - Health
---

# Field Mapping for EHRCarePlanActivity

Fields in the EHRCarePlanActivity object on the Health Cloud managed package map to the fields in the CarePlanActivity object in the platform. When you plan to migrate data from the EHRCarePlanActivity object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|ActionsResulting__c|Long Text Area(32768)|CarePlanActivity.Description|Text(255)|
|ActivityPeriod__c|Text(255)|CarePlanActivity.ScheduleDescription|Text(255)|
|ActivitySchedule__c|Text(255)|CarePlanActivity.ActivityTiming|Lookup(Activity Timing)|
|CarePlan__c|Lookup(EHR Care Plan)|CarePlanActivity.CarePlan|Master-Detail(Care Plan)|
|Category__c|Text(255)|CarePlanActivity.ActivityType|Picklist|
|CodeLabel__c|Text(255)|N/A|N/A|
|CodeSystem__c|Text(255)|N/A|N/A|
|Code__c|Text(255)|CarePlanActivity.ActivityCode|Lookup(Code Set,Code Set Bundle)|
|DailyAmount__c|Text(255)|N/A|N/A|
|Details__c|Long Text Area(32768)|CarePlanActivity.Description|Text(255)|
|IsProhibited__c|Checkbox|CarePlanActivity.ProhibitedActivity|Picklist|
|IsRestricted__c|Checkbox|N/A|N/A|
|IsVisibleOnPatientCard__c|Formula (Checkbox)|N/A|N/A|
|LocationId__c|Text(255) (External ID)|CarePlanActivity.Location|Lookup(Healthcare Facility,Location)|
|LocationLine1__c|Text(255)|N/A|N/A|
|LocationLine2__c|Text(255)|N/A|N/A|
|LocationName__c|Text(255)|N/A|N/A|
|LocationPostalCode__c|Text(255)|N/A|N/A|
|LocationStartDate__c|Date/Time|N/A|N/A|
|LocationState__c|Text(255)|N/A|N/A|
|LocationTelecom__c|Text(255)|N/A|N/A|
|LocationText__c|Long Text Area(32768)|N/A|N/A|
|LocationType__c|Text(255)|N/A|N/A|
|LocationUse__c|Text(255)|N/A|N/A|
|Notes__c|Long Text Area(32768)|AuthorNotes|Object|
|ProductMedication255__c|Text(255)|N/A|N/A|
|ProductMedication__c|Long Text Area(32768)|CarePlanActivity.AdministeredProduct|Lookup(Medication)|
|ProductSubstance255__c|Text(255)|N/A|N/A|
|ProductSubstance__c|Long Text Area(32768)|N/A|N/A|
|Quantity__c|Text(255)|CarePlanActivity.SuppliedQuantity|Number(18, 0)|
|RelatedCarePlanGoal1__c|Lookup(EHR Care Plan Goal)|N/A|N/A|
|RelatedCarePlanGoal2__c|Lookup(EHR Care Plan Goal)|N/A|N/A|
|RelatedCarePlanGoal3__c|Lookup(EHR Care Plan Goal)|N/A|N/A|
|RelatedCarePlanGoal4__c|Lookup(EHR Care Plan Goal)|N/A|N/A|
|RelatedCarePlanGoal5__c|Lookup(EHR Care Plan Goal)|N/A|N/A|
|RelatedEncounter__c|Lookup(EHR Encounter)|N/A|N/A|
|RelatedMedicationPrescription__c|Lookup(EHR Medication Prescription)|N/A|N/A|
|SourceSystemModified__c|Date/Time|N/A|N/A|
|SourceSystem__c|Text(64)|N/A|N/A|
|Status__c|Text(255)|CarePlanActivity.Status|Picklist|
|TypeCode__c|Text(255)|CarePlanActivity.StatusReasonCode|Lookup(Code Set,Code Set Bundle)|
|TypeLabel__c|Text(255)|N/A|N/A|
|TypeSystem__c|Text(255)|N/A|N/A|

