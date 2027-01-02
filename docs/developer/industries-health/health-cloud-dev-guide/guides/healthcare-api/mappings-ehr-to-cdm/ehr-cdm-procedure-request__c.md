---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86035d066c467d3f458bd04aeaf1b762467162eb7e090e8dfdc601b871ba728b
title: EhrProcedureRequest__c to ClinicalServiceRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-procedure-request__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-procedure-request__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c29d96d6d037b6bb11dcda2be935a551019751bb5b9832dded28dfb10a0db71
products:
  - Health
---

# EhrProcedureRequest__c to ClinicalServiceRequest

Fields in EhrProcedureRequest__c map to ClinicalServiceRequest and its child object in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Fields|Notes|
|-----|-------|--------------------------|-----|
|`Account​__c`|Name of the person the procedure was performed on.|`Clinical​Service​Request​.Patient​Id`|N/A|
|`Body​Site​__c`|Anatomical location for the procedure.|`Clinical​Service​Request​Detail​.​Detail​CodeId`|Body site is specified by selecting the code for the site in the `Clinical​Service​Request​Detail​.​Detail​CodeId` field, and selecting `Body Site` in the `Clinical​Service​Request​Detail​.​Detail​Type` field.|
|`Body​Site​__c`|Anatomical location for the procedure.|`Clinical​Service​Request​Detail​.​Detail​Type`|Body site is specified by selecting the code for the site in the `Clinical​Service​Request​Detail​.​Detail​CodeId` field, and selecting `Body Site` in the `Clinical​Service​Request​Detail​.​Detail​Type` field.|
|`Category​__c`|High-level categorization of the procedure.|`Clinical​Service​Request​.Category​Id`|This field is a reference to a code set bundle.|
|`Code​__c`|Industry-standard code for the procedure.|`Clinical​Service​Request​.​Request​Code​Id`|This field is a reference to a code set bundle.|
|`Code​Label​__c`|Industry-standard name for the procedure.|`Clinical​Service​Request​.​Request​Code​Id`|This field is a reference to a code set bundle.|
|`Encounter​__c`|Encounter associated with the procedure.|`Clinical​Service​Request​.Clinical​Encounter​Id`|N/A|
|`Notes​__c`|Additional information about the procedure.|`Author​Note`|Notes are added to a procedure by creating `Author​Note` records that reference the procedure record as its parent record.|
|`Ordered​By__c`|Name of the practitioner making the request.|`Clinical​Service​Request​.​Requester​Id`|N/A|
|`Ordered​On__c`|Date and time the request was created.|`Clinical​Service​Request​.Date​Signed`|N/A|
|`Priority​__c`|Priority of the procedure. Picklist values: ASAP, Routine, Stat, Urgent.|`Clinical​Service​Request​.Priority`|N/A|
|`Reason1​__c`|Reason that the procedure was requested.|`Clinical​Service​Request​.Reason​CodeId`, `Clinical​Service​Request​.Diagnostic​ReportId`, `Clinical​Service​Request​.Condition​Id`, `Clinical​Service​Request​.Observation​Id`, `Clinical​Service​Request​Detail​.​Detail​Record​Id`|To support many-to-one values for reason in a service request, use the `Clinical​Service​Request​Detail​` child object. Use the `Clinical​Service​Request​Detail​.​Detail​Record​Id` field and select `Reason Reference` as the value for the `Clinical​Service​Request​Detail​.​Detail​Type` field.|
|`Reason2​__c`|Reason that the procedure was requested.|`Clinical​Service​Request​.Reason​CodeId`, `Clinical​Service​Request​.Diagnostic​ReportId`, `Clinical​Service​Request​.Condition​Id`, `Clinical​Service​Request​.Observation​Id`, `Clinical​Service​Request​Detail​.​Detail​Record​Id`|To support many-to-one values for reason in a service request, use the `Clinical​Service​Request​Detail​` child object. Use the `Clinical​Service​Request​Detail​.​Detail​Record​Id` field and select `Reason Reference` as the value for the `Clinical​Service​Request​Detail​.​Detail​Type` field.|
|`Reason3​__c`|Reason that the procedure was requested.|`Clinical​Service​Request​.Reason​CodeId`, `Clinical​Service​Request​.Diagnostic​ReportId`, `Clinical​Service​Request​.Condition​Id`, `Clinical​Service​Request​.Observation​Id`, `Clinical​Service​Request​Detail​.​Detail​Record​Id`|To support many-to-one values for reason in a service request, use the `Clinical​Service​Request​Detail​` child object. Use the `Clinical​Service​Request​Detail​.​Detail​Record​Id` field and select `Reason Reference` as the value for the `Clinical​Service​Request​Detail​.​Detail​Type` field.|
|`Reason4​__c`|Reason that the procedure was requested.|`Clinical​Service​Request​.Reason​CodeId`, `Clinical​Service​Request​.Diagnostic​ReportId`, `Clinical​Service​Request​.Condition​Id`, `Clinical​Service​Request​.Observation​Id`, `Clinical​Service​Request​Detail​.​Detail​Record​Id`|To support many-to-one values for reason in a service request, use the `Clinical​Service​Request​Detail​` child object. Use the `Clinical​Service​Request​Detail​.​Detail​Record​Id` field and select `Reason Reference` as the value for the `Clinical​Service​Request​Detail​.​Detail​Type` field.|
|`Scheduled​DateTime​__c`|Scheduled date and time to perform the procedure.|`Clinical​Service​Request​.Start​Date`|For point-in-time values, use the start date field. For periods, use both the start date and end date fields.|
|`Scheduled​DateTime​__c`|Scheduled date and time to perform the procedure.|`Clinical​Service​Request​.End​Date`|For point-in-time values, use the start date field. For periods, use both the start date and end date fields.|
|`Source​SystemId​__c`|Record ID from a system outside of Salesforce.|`Clinical​Service​Request​.Source​System`|N/A|
|`Status​__c`|Status of the procedure request. Picklist values: Accepted, Completed, Draft, In Progress, Not Completed, Proposed, Received, Rejected, Requested, Suspended.|`Clinical​Service​Request​.Status`|N/A|

