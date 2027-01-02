---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb0d79f7236680b8c10f36b7faea934d4432cfec9043bdeeb34ea9e196050bba
title: EhrProcedure__c to PatientMedicalProcedure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrprocedure__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrprocedure__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cb8b73a42f1102994bb61591618ca8431715ee201a34318fc26ca05a5da1f20
products:
  - Health
---

# EhrProcedure__c to PatientMedicalProcedure

Fields in EhrProcedure​\_\_c map to PatientMedicalProcedure and its child object in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Fields|Notes|
|-----|-------|--------------------------|-----|
|`Account​__c`|The person account that represents the patient.|`Patient​Medical​​Procedure​.PatientId`|N/A|
|`Body​Site​__c`|Anatomical location for the procedure.|`Patient​Medical​​Procedure​Detail​.​Detail​CodeId`|Body site is specified by selecting the code for the site in the `Patient​Medical​​Procedure​Detail` record, and select `Body Site` in the `Patient​Medical​​Procedure​Detail​.​Detail​CodeId` field.|
|`Body​Site​__c`|Anatomical location for the procedure.|`Patient​Medical​​Procedure​Detail​.​Detail​Type`|Body site is specified by selecting the code for the site in the `Patient​Medical​​Procedure​Detail` record, and select `Body Site` in the `Patient​Medical​​Procedure​Detail​.​Detail​CodeId` field.|
|`Category​__c`|High-level categorization of the procedure.|`Patient​Medical​​Procedure​.​TypeId`|The Clinical data model implementation is a code set bundle.|
|`Code​__c`|Industry-standard code for the procedure.|`Patient​Medical​​Procedure​.​CodeId`|The Clinical data model implementation is a code set bundle.|
|`Code​Label​__c`|Industry-standard name for the procedure.|`Patient​Medical​​Procedure​.​CodeId`|The Clinical data model implementation is a code set bundle.|
|`Complication​__c`|Code that identifies any resulting complication.|`Patient​Medical​​Procedure​Detail​.​Detail​CodeId`|Complication is specified by selecting the code for the complication in the `Patient​Medical​​Procedure​Detail` record, and select `Complication` in the `Patient​Medical​​Procedure​Detail​.​Detail​CodeId` field.|
|`Complication​__c`|Code that identifies any resulting complication.|`Patient​Medical​​Procedure​Detail​.​Detail​Type`|Complication is specified by selecting the code for the complication in the `Patient​Medical​​Procedure​Detail` record, and select `Complication` in the `Patient​Medical​​Procedure​Detail​.​Detail​CodeId` field.|
|`Encounter​__c`|Encounter associated with the procedure.|`Patient​Medical​​Procedure​.Clinical​Encounter​Id`| |
|`FollowUp​Instructions​__c`|Instructions for follow-up care.|`Patient​Medical​​Procedure​Detail​.​Detail​CodeId`|Follow up instructions are specified by selecting the code for the follow up instructions in the `Patient​Medical​​Procedure​Detail` record, and select `Follow Up` in the `Patient​Medical​​Procedure​Detail​.​Detail​CodeId` field.|
|`FollowUp​Instructions​__c`| |Patient​Medical​​Procedure​Detail​.​Detail​Type|Follow up instructions are specified by selecting the code for the follow up instructions in the `Patient​Medical​​Procedure​Detail` record, and select `Follow Up` in the `Patient​Medical​​Procedure​Detail​.​Detail​CodeId` field.|
|`Items​Used​__c`|Items used during the procedure.|`Patient​Medical​​Procedure​Detail​.​Detail​CodeId`|Items used in a procedure are specified by selecting the code for the used items in the `Patient​Medical​​Procedure​Detail` record, and select `Used Item` in the `Patient​Medical​​Procedure​Detail​.​Detail​CodeId` field.|
|`Items​Used​__c`|Items used during the procedure.|Patient​Medical​​Procedure​Detail​.​Detail​Type|Items used in a procedure are specified by selecting the code for the used items in the `Patient​Medical​​Procedure​Detail` record, and select `Used Item` in the `Patient​Medical​​Procedure​Detail​.​Detail​CodeId` field.|
|`Location​__c`|Physical location where the procedure was performed, such as a clinic or medical office.|`Patient​Medical​​Procedure​.FacilityId`|N/A|
|`Notes​__c`|Additional information about the procedure.|`Author​Note`|Notes are added to a procedure by creating `Author​Note` records that reference the procedure record as its parent record.|
|`Not​Performed​__c`|Whether the procedure was not performed as scheduled.|`Patient​Medical​​Procedure​.Status`|This value can be specified by selecting the appropriate status in the `Patient​Medical​​Procedure​.Status` field.|
|`Outcome​__c`|Result of the procedure.|`Patient​Medical​​Procedure​.Outcome`|The Clinical data model implementation is a code set.|
|`Performed​DateTime​__c`|Date and time that the procedure was performed.|`Patient​Medical​​Procedure​.Start​Date`|N/A|
|`Reason1​__c`|Reason that the procedure was requested.|`Patient​Medical​​Procedure​.Reason​CodeId`, `Patient​Medical​​Procedure​.Reason​Reference​Id`|The Clinical data model implementation supports specifying a code set bundle, condition, observation, procedure, or diagnostic summary as the reason for a procedure.|
|`Reason2​__c`|Reason that the procedure was requested.|`Patient​Medical​​Procedure​.Reason​CodeId`, `Patient​Medical​​Procedure​.Reason​Reference​Id`|The Clinical data model implementation supports specifying a code set bundle, condition, observation, procedure, or diagnostic summary as the reason for a procedure.|
|`Reason3​__c`|Reason that the procedure was requested.|`Patient​Medical​​Procedure​.Reason​CodeId`, `Patient​Medical​​Procedure​.Reason​Reference​Id`|The Clinical data model implementation supports specifying a code set bundle, condition, observation, procedure, or diagnostic summary as the reason for a procedure.|
|`Reason4​__c`|Reason that the procedure was requested.|`Patient​Medical​​Procedure​.Reason​CodeId`, `Patient​Medical​​Procedure​.Reason​Reference​Id`|The Clinical data model implementation supports specifying a code set bundle, condition, observation, procedure, or diagnostic summary as the reason for a procedure.|
|`Reason​Not​Performed​__c`|Reason that the procedure was not performed.|`Patient​Medical​​Procedure​.Status​Reason​​CodeId`|This information can be specified in a procedure record by selecting an appropriate value in the `Patient​Medical​​Procedure​.Status​Reason​​CodeId` field.|
|`Report​__c`|Name of the report related to the procedure.|`Patient​Medical​​Procedure​.ReportId`|N/A|
|`Request​__c`|Reference to the request for the procedure.|`Patient​Medical​​Procedure​Detail​.​Detail​RecordId`|This information can be specified for a procedure by selecting the appropriate `Clinical​Service​Request` record in the `Patient​Medical​​Procedure​Detail​.​Detail​RecordId` field and selecting `Based On` as the value for the `Patient​Medical​​Procedure​Detail​.​Detail​Type` field.|
|`Request​__c`|Reference to the request for the procedure.|`Patient​Medical​​Procedure​Detail​.​Detail​Type`|This information can be specified for a procedure by selecting the appropriate `Clinical​Service​Request` record in the `Patient​Medical​​Procedure​Detail​.​Detail​RecordId` field and selecting `Based On` as the value for the `Patient​Medical​​Procedure​Detail​.​Detail​Type` field.|
|`Source​SystemId​__c`|Record ID from a system outside of Salesforce.|`Patient​Medical​​Procedure​.Source​System`|N/A|
|`Status_c`|Status of the procedure. Picklist values: Completed, Entered in Error, In Progress, Not Completed.|`Patient​Medical​​Procedure​.Status`|N/A|

