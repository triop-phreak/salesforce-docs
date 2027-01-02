---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b060d90949117eb60123c2134062da0f8980d6f7d881b821977c25583ff3ae0d
title: EhrImmunizationReaction​__c to PatientHealthReaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrimmunizationreaction__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrimmunizationreaction__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8109c663495793a6b93c8fd4ca9feadf5392af83daae0e1a708cfab2b3742f15
products:
  - Health
---

# EhrImmunizationReaction​\_\_c to PatientHealthReaction

Fields in EhrImmunizationReaction​\_\_c map to PatientHealthReaction in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Account​__c`|The person account that represents the patient in Lightning Platform.|N/A|The reaction is connected to an immunization record, and that immunization record is connected to a patient record.|
|`Details​__c`|Additional information about the reaction.|`Patient​Health​Reaction​.​Details`|N/A|
|`Ehr​Observation​__c`|Measurements and assertions made regarding a patient or device. Lookup to EhrObservation​\_\_c.|`Patient​Health​Reaction​.​ObservationId`|N/A|
|`Immunization​__c`|Information about the administration of vaccines to patients. Lookup to EhrImmunization​\_\_c.|`Patient​Health​Reaction​.​ParentId`|N/A|
|`IsRestricted​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisible​OnPatient​Card​__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Name`|The EHR immunization reaction ID. Limit: 255 characters.|`Patient​Health​Reaction​.​Name`|N/A|
|`Reaction255​__c`|Details about a reaction that follows an immunization. Limit: 255 characters.|`Patient​Health​Reaction​.​Details`|N/A|
|`Reaction​__c`|The long text description of a reaction that follows an immunization.|Not supported|N/A|
|`Reaction​Start​Date​__c`|The date when the reaction to the immunization first occurred.|`Patient​Health​Reaction​.​Reaction​DateTime`|N/A|
|`Self​Reported​__c`|Whether the reaction was self-reported (`true`) or not (`false`). The default checkbox value is deselected.|`Patient​Health​Reaction​.​IsSelf​Reported`|N/A|
|`Source​System​__c`|The external system of record.|Not supported|N/A|
|`Source​SystemId​__c`|The ID of the record in the source system.|Not supported|N/A|
|`Source​System​Modified​__c`|The date and time when the record was last modified in the source system.|Not supported|N/A|

