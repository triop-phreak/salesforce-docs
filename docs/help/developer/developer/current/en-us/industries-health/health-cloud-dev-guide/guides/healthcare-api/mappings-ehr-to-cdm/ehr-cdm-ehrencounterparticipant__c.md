---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7f93d81bebd4fe68376d9d3614df395e8a9579bab41816aa44eed3dc3efc648
title: EhrEncounterParticipant​__c to ClinicalEncounterProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrencounterparticipant__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrencounterparticipant__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e4c437d22b4fd137a43460bc23bcf480d5a417a516a284c746055a6fc95b438
products:
  - Health
---

# EhrEncounterParticipant​\_\_c to ClinicalEncounterProvider

Fields in EhrEncounterParticipant​\_\_c map to ClinicalEncounterProvider and its child objects in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Encounter​__c`|An interaction between a patient and one or more healthcare providers for the purpose of providing the patient with healthcare services or assessing a patient’s health status.|`​​Clinical​Encounter​​Provider​.​​​Clinical​EncounterId`|N/A|
|`End​Date​__c`|The last date when the specified participant was present during the patient encounter. Periods can overlap or be subsets of the overall encounters period.|`​​Clinical​Encounter​​Provider​.​​​End​Date`|N/A|
|`IsRestricted​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisible​OnPatient​Card​__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Name`|The EHR encounter participant ID. Limit: 255 characters.|`​​Clinical​Encounter​​Provider​.​Name`|N/A|
|`Practitioner​__c`|A person who’s involved in the providing of healthcare services. Lookup to EhrPractitioner​\_\_c.|`​​Clinical​Encounter​​Provider​.​Practitioner​Id`|N/A|
|`Related​Person​__c`|A person who’s involved in a patient’s healthcare but isn’t the target of care and doesn’t have a formal responsibility in the process. Lookup to EhrRelatedPerson​\_\_c.|Not supported|N/A|
|`Source​System​__c`|The external system of record.|`​​Clinical​Encounter​​​.​​​Source​System`|A child record shares its source system details with its parent record.|
|`Source​SystemId​__c`|The ID of the record in the source system.|`​​Clinical​Encounter​​​.​​​Source​System​Identifier`|A child record shares its source system details with its parent record.|
|`SourceSystem​Modified​__c`|The date and time when the record was last modified in the source system.|`​​Clinical​Encounter​​​.​​​Source​System​Modified`|A child record shares its source system details with its parent record.|
|`Start​Date​__c`|The last date when the specified participant was present during the patient encounter. Periods can overlap or be subsets of the overall encounters period.|`​​Clinical​Encounter​​Provider​.​​​Start​Date`|N/A|
|`Type​Code​__c`|The system-defined code that represents the role of the participant in the patient encounter. The type indicates how an individual participates in a patient encounter. It includes nonpractitioner participants and differs from practitioner roles. Examples include admitting doctor, attending doctor, translator, and consulting doctor.|`Clinical​Encounter​​Provider​.​Practitioner​TypeId`|This code value is specified as a reference to a code set bundle record.|
|`Type​Label​__c`|The human-readable label that represents the role of the participant in the patient encounter. The type indicates how an individual participates in a patient encounter. It includes nonpractitioner participants and differs from practitioner roles. Examples include admitting doctor, attending doctor, translator, and consulting doctor.|`Clinical​Encounter​​Provider​.​Practitioner​TypeId`|This code value is specified as a reference to a code set bundle record.|
|`Type​System​__c`|The system that defines the role of the participant in the patient encounter. The type indicates how an individual participates in a patient encounter. It includes nonpractitioner participants and differs from practitioner roles. Examples include admitting doctor, attending doctor, translator, and consulting doctor.|`Clinical​Encounter​​Provider​.​Practitioner​TypeId`|This code value is specified as a reference to a code set bundle record.|

