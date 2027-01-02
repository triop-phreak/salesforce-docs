---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5df9312572d4db0ba84cf638c8e2557fafccfa3570e47df770dca500bec59819
title: EhrRelatedObservation​__c to CareOberservationComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrrelatedobservation__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrrelatedobservation__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea0f915e34c7af2f17ac8f4e8c283276aca3599571e2a571fd1e7d344016cef3
products:
  - Health
---

# EhrRelatedObservation​\_\_c to CareOberservationComponent

Fields in EhrRelatedObservation​\_\_c map to CareOberservationComponent in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`IsRestricted__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisibleOnPatientCard__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Name`|The EHR related observation name. Limit: 255 characters.|Not supported|N/A|
|`Observation__c`|The measurements and assertions made, regarding a patient or device, that this observation is related to.|`Care​Observation​Component​.​Observed​Value​CodeId`|Observation value in code.|
|`CareObservationComponent.ObservationStartTime`|N/A|`CareObservationComponent.ObservationEndTime`|Observation value in period.|
|`CareObservationComponent.NumericValue`|N/A|`CareObservationComponent.ObservedValueUnitId`|Observation value in integer and quantity.|
|`CareObservationComponent.ObservedValueNumerator`|N/A|`CareObservationComponent.ObservedValueDenominator`|Observation value in range and ratio.|
|`RelatedObservation__c`|The related observation. Lookup to EhrObservation​\_\_c.|`Care​Observation​Component​.​Care​Observation​Id`|N/A|
|`SourceSystem__c`|The external system of record.|`​Care​Observation​.​Source​System`|N/A|
|`SourceSystemId__c`|The ID of the record in the source system.|`​Care​Observation​.​Source​System​Identifier`|N/A|
|`SourceSystemModified__c`|The date and time when the record was last modified in the source system.|`​Care​Observation​.​Source​System​Modified`|N/A|
|`Type__c`|The type of relationship that exists with the target observation. Picklist values: derived-from, has-component, has-member, interfered-by, qualified-by, replaces, and sequel-to.|Not supported|N/A|
|`TypeCode__c`|The system-defined code that represents the type of relationship that exists with the target observation.|`Care​Observation​Component​.​Component​Type​CodeId`|N/A|
|`TypeLabel__c`|The human-readable label that represents the type of relationship that exists with the target observation.|N/A|N/A|
|`TypeSystem__c`|The system that defines the type of relationship that exists with the target observation.|N/A|N/A|

