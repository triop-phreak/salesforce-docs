---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f36d72cf64ae80049d0ef17dc62f2e9b19c58d4328cfb1fe6f50489f61b2500
title: EhrMedicationStatement​__c to Medication​Statement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrmedicationstatement__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrmedicationstatement__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59c0804a4414c5cbebc7638905b3a15795788c5049dd2e2482f8e298f85550a7
products:
  - Health
---

# EhrMedicationStatement​\_\_c to Medication​Statement

Fields in EhrMedicationStatement​\_\_c map to Medication​Statement in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Account​__c`|The person account that represents the patient in Lightning Platform|`Medication​Statement​.PatientId`|N/A|
|`Device​__c`|A manufactured item that’s used in the providing of healthcare without being substantially changed through that activity. Lookup to EhrDevice​\_\_c.|Not supported|N/A|
|`IsRestricted​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisible​OnPatient​Card​__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Medication​Code​__c`|The system-defined code that identifies a medication.|`Medication​Statement​.Medication​CodeId`|N/A|
|`Medication​Code​Label​__c`|The human-readable label that identifies a medication.|`Medication​Statement​.Medication​CodeId`|N/A|
|`Medication​​Code​​System​__c`|The system that defines a medication.|`Medication​Statement​.Medication​CodeId`|N/A|
|`Medication​Expiration​__c`|The date when a specific batch of product expires.|`​Medication​.Expiration​Date​Time`|The expiration date is recorded on the medication record linked to the medication statement.|
|`Medication​IsBrand​__c`|Whether the item is attributable to a specific manufacturer (`true`) or not (`false`). The default checkbox value is deselected.<br/>The manufacturer doesn’t have to be known.|`​Medication​.Manufacturer​Id`|If the medication is a brand name medication, then the manufacturer is specified in this field on the linked medication record.|
|`Medication​Kind​Code​__c`|The system-defined code that represents the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Medication​Kind​Label​__c`|The human-readable label that represents the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Medication​Kind​System​__c`|The system that defines the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Medication​Lot​Number​__c`|The assigned lot number of a batch of the specified product.|`Medication​.Batch​Number`|The lot number is specified in the linked medication record.|
|`Medication​Name​__c`|A common commercial name for the medication.|`Medication​.Name`|This information is specified in the `Medication` record.|
|`Medication​Product​Form​Code​__c`|The system-defined code that represents the form of the medication: powder, tablet, or carton + code.|`Medication​.Medication​FormId`|This information is specified in the `Medication` record.|
|`Medication​Product​Form​Label​__c`|The human-readable label that represents the form of the medication: powder, tablet, or carton + human-readable label.|`Medication​.Medication​FormId`|This information is specified in the `Medication` record.|
|`Medication​Product​Form​System​__c`|The system that defines the form of the medication: powder, tablet, or carton + system.|`Medication​.Medication​FormId`|This information is specified in the `Medication` record.|
|`Name`|The EHR medication statement ID. Limit: 255 characters.|`Identifier`|The identifier information for an medication statement is represented as `Identifier` records that reference the medication statement record using their `Identifier​.Parent​RecordId` field​.|
|`Patient​__c`|The person who’s taking the medication. Lookup to EhrPatient​\_\_c.|`Medication​Statement​.PatientId`|N/A|
|`Reason​Not​Given​Code​__c`|The system-defined code that indicates why the medication wasn’t taken.|`Medication​Statement​.​Status​Reason​CodeId`|This information can be specified using the `Medication​Statement​.​Status​Reason​CodeId` field because it’s a subset of status reason.|
|`Reason​Not​Given​Label​__c`|The human-readable label that indicates why the medication wasn’t taken.|`Medication​Statement​.​Status​Reason​CodeId`|This information can be specified using the `Medication​Statement​.​Status​Reason​CodeId` field because it’s a subset of status reason.|
|`Reason​Not​Given​System​__c`|The system that indicates why the medication wasn’t taken.|`Medication​Statement​.​Status​Reason​CodeId`|This information can be specified using the `Medication​Statement​.​Status​Reason​CodeId` field because it’s a subset of status reason.|
|`Source​System​__c`|The external system of record.|`​Medication​Statement​.​Source​System`|N/A|
|`Source​SystemId​__c`|The ID of the record in the source system.|`​Medication​Statement​.​Source​System​Identifier`|N/A|
|`Source​System​Modified​__c`|The date and time when the record was last modified in the source system.|`​Medication​Statement​.​Source​System​Modified`|N/A|
|`Was​Not​Given​__c`|Whether the medication wasn’t taken (`true`) or was taken (`false`). The default checkbox value is deselected.|`Medication​Statement​.​Status`|This information can be specified using the `Medication​Statement​.​Status` field because it’s a subset of status.|
|`When​Given​__c`|The date when the medication was taken.|`Medication​Statement​.Start​Date​Time`|N/A|

