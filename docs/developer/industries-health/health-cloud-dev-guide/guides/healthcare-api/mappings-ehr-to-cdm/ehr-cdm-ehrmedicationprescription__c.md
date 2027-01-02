---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7f5f5201b9f17694f9f1158b94e36a4148785abab98f1d18e98521843682763
title: EhrMedicationPrescription__c to Medication​​Request
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrmedicationprescription__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrmedicationprescription__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51d370ac1a611ed490c082bd3b4e6a834cc8ebae2ce9e341020aea8912d1a3ab
products:
  - Health
---

# EhrMedicationPrescription__c to Medication​​Request

Fields in EhrMedicationPrescription__c map to MedicationRequest in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Account​__c`|The person account that represents the patient in Lightning Platform.|​`Medication​​Request​.​Patient​Id`|N/A|
|`Date​Written​__c`|The date (and optionally time) when the prescription was written.|​`Medication​​Request​.​Prescribed​Date`|N/A|
|`Dispense​Expected​Supply​Duration​__c`|The period of time over which the supplied product is expected to be used, or the length of time the dispense is expected to last.|Not Supported|N/A|
|`Dispense​Medication​Label​__c`|The human-readable label that identifies and defines a medication.|Not supported|N/A|
|`Dispense​Medication​Code​__c`|The system-defined code that identifies the medication being administered.|Not supported|N/A|
|`Dispense​Medication​Code​System​__c`|The system that defines the code that identifies this medication.|Not supported|N/A|
|`Dispense​Medication​Expiration​__c`|The date when a specific batch of product expires.|Not Supported|N/A|
|`Dispense​Medication​IsBrand​__c`|Whether the item is attributable to a specific manufacturer (`true`) or not (`false`). The default checkbox value is deselected.<br/>The manufacture doesn’t have to be known.|Not Supported|N/A|
|`Dispense​Medication​KindCode​__c`|The system-defined code that represents the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Dispense​Medication​KindLabel​__c`|The human-readable label that represents the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Dispense​Medication​KindSystem​__c`|The system that defines the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Dispense​Medication​LotNumber​__c`|The assigned lot number of a batch of the specified product.|Not Supported|N/A|
|`Dispense​Medication​Name​__c`|A common commercial name for the medication.|Not supported|N/A|
|`Dispense​Medication​Product​Form​Code​__c`|The system-defined code that represents the form of the product: powder, tablet, or carton + code.|Not Supported|Medication form is specified in the linked Medication record.|
|`Dispense​Medication​Product​Form​Label​__c`|The human-readable label that represents the form of the product: powder, tablet, or carton + human-readable label.|Not Supported|Medication form is specified in the linked Medication record.|
|`Dispense​Medication​Product​Form​System​__c`|The system that defines the form of the product: powder, tablet, or carton + system.|Not Supported|Medication form is specified in the linked Medication record.|
|`Dispense​Number​OfRepeated​Allowed​__c`|The number of allowed repeats of the medication dispense. For example, the number of times the prescribed quantity is to be supplied, including the initial standard fill.|Not Supported|N/A|
|`Dispense​Quantity​Unit​__c`|A unit of measurement in the amount to be dispensed for one fill.|Not Supported|N/A|
|`Dispense​Quantity​Value​__c`|The amount of medication to supply per dispense.|Not Supported|N/A|
|`Dispense​Validity​Period​End​__c`|The last date when the prescription is considered valid (not stale) by the prescriber. Dispenses must not be made against the prescription after this date.|Not Supported|N/A|
|`Dispense​Validity​Period​Start​__c`|The earliest date when the prescription can be filled for the first time. If not specified, the prescription is open-ended or defaults to a stale date based on regulations.|Not Supported|N/A|
|`Encounter​__c`|An interaction between a patient and one or more healthcare providers for the purpose of providing the patient with healthcare services or assessing a patient’s health status. Lookup to EhrEncounter​\_\_c.|`​Medication​​Request​.Clinical​Encounter​Id`|N/A|
|`Is​Restricted​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisible​OnPatient​Card​__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Medication​Code​__c`|The system-defined code that identifies a medication.|`Medication​​Request​.​Medication​Code​Id`|This code value is specified as a reference to a code set bundle record.|
|`Medication​Code​Label​__c`|The human-readable label that identifies a medication.|`Medication​​Request​.​Medication​Code​Id`|This code value is specified as a reference to a code set bundle record.|
|`Medication​Code​System​__c`|The system that defines a medication.|`Medication​​Request​.​Medication​Code​Id`|This code value is specified as a reference to a code set bundle record.|
|`Medication​Expiration​__c`|The date when a specific batch of product expires.|`​Medication​.Expiration​Date​Time`|This information is specified in the `Medication` record.|
|`Medication​IsBrand​__c`|Whether the item is attributable to a specific manufacturer (`true`) or not (`false`). The default checkbox value is deselected.<br/>The manufacturer doesn’t have to be known.|`​Medication​.Manufacturer​Id`|If the medication is a brand name medication, then the manufacturer is specified in this field on the linked medication record.|
|`Medication​Kind​Code​__c`|The system-defined code that represents the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Medication​Kind​Label​__c`|The human-readable label that represents the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Medication​Kind​System​__c`|The system that defines the kind of medication. Medications are either a single administrable product or a package that contains one or more products.|Not supported|N/A|
|`Medication​Lot​Number​__c`|The assigned lot number of a batch of the specified product.|`Medication​.Batch​Number`|This information is specified in the `Medication` record.|
|`Medication​Name​__c`|A common commercial name for the medication.|`Medication​.Name`|This information is specified in the `Medication` record.|
|`Medication​Product​Form​Code​__c`|The system-defined code that represents the form of the medication: powder, tablet, or carton + code.|`Medication​.Medication​FormId`|Medication form is specified in the linked Medication record.|
|`Medication​Product​Form​Label​__c`|The human-readable label that represents the form of the medication: powder, tablet, or carton + human-readable label.|`Medication​.Medication​FormId`|Medication form is specified in the linked Medication record.|
|`Medication​Product​Form​System​__c`|The system that defines the form of the medication: powder, tablet, or carton + system.|`Medication​.Medication​FormId`|Medication form is specified in the linked Medication record.|
|`Name`|The EHR medication prescription ID. Limit: 255 characters.|`Identifier`|The identifier information for a medication request is represented as `Identifier` records that reference the medication request record using their `Identifier​.Parent​RecordId` field​.|
|`Patient​__c`|The person to whom a medication will be given. Lookup to EhrPatient​\_\_c.|​`Medication​​Request​.​Patient​Id`|N/A|
|`Prescriber​__c`|The healthcare professional who’s responsible for authorizing the prescription. Lookup to EhrPractitioner​\_\_c.|`​Medication​​Request​.​​Requester​Id`|N/A|
|`Prescriber​Name​__c`|The long text description of the name of the healthcare professional who’s responsible for authorizing the prescription.|Not supported|N/A|
|`Reason​Code​__c`|The system-defined code that represents the reason or indication for writing the prescription.|`​Medication​​Request​.​Reason​Code​Id`|N/A|
|`Reason​Label​__c`|The human-readable label that represents the reason or indication for writing the prescription.|`​Medication​​Request​.​Reason​Code​Id`|N/A|
|`Reason​System​__c`|The system that defines the reason or indication for writing the prescription.|`​Medication​​Request​.​Reason​Code​Id`|N/A|
|`Reason​Condition​__c`|Lookup to EhrCondition​\_\_c.|`​Medication​​Request​.​Reason​Reference​Id`|N/A|
|`Source​System​__c`|The external system of record.|`​Medication​​Request​.​Source​System`|N/A|
|`Source​SystemId​__c`|The ID of the record in the source system.|`​Medication​​Request​.​Source​System​Identifier`|N/A|
|`Source​System​Modified​__c`|The date and time when the record was last modified in the source system.|`​Medication​​Request​.​Source​System​Modified`|N/A|
|`Status​Code​__c`|The code that specifies the state of the order, typically active or completed.|`Medication​​Request​.​Status`|The clinical data model implementation is a picklist.|
|`Status​Label​__c`|The human-readable label that specifies the state of the order, typically active or completed.|`Medication​​Request​.​Status`|The clinical data model implementation is a picklist.|
|`Status​System​__c`|The system that defines the state of the order, typically active or completed.|`Medication​​Request​.​Status`|The clinical data model implementation is a picklist.|
|`Substitute​Restrict​Reason​Code​__c`|The system-defined code that indicates the reason why a substitution can’t be performed.|`Medication​​Request​.​Substitution​Reason​Code​Id`|While the `Substitute​Restrict​Reason​Code​__c` field records why a substitution is restricted, the `​Medication​​Request​.​Substitution​Reason​Code​Id` field records why a substitution is allowed.|
|`Substitute​Restrict​Reason​Label​__c`|The human-readable label that indicates the reason why a substitution can’t be performed.|`Medication​​Request​.​Substitution​Reason​Code​Id`|While the `Substitute​Restrict​Reason​Code​__c` field records why a substitution is restricted, the `​Medication​​Request​.​Substitution​Reason​Code​Id` field records why a substitution is allowed.|
|`Substitute​Restrict​Reason​System​__c`|The system that defines the reason why a substitution can’t be performed.|`Medication​​Request​.​Substitution​Reason​Code​Id`|While the `Substitute​Restrict​Reason​Code​__c` field records why a substitution is restricted, the `​Medication​​Request​.​Substitution​Reason​Code​Id` field records why a substitution is allowed.|
|`Substitute​Restrict​Type​Code​__c`|The system-defined code that indicates whether a different drug can be dispensed from what was prescribed.|`Medication​​Request​.​Allowed​Substitution​Type​Code​Id`|While the `Medication​​Request​.​Substitution​Reason​Code​Id` field records what type of substitution is restricted, the `Medication​​Request​.​Allowed​Substitution​Type​Code​Id` field records what type of substitution is allowed.|
|`Substitute​Restrict​Type​Label​__c`|The human-readable label that indicates whether a different drug can be dispensed from what was prescribed.|`Medication​​Request​.​Allowed​Substitution​Type​Code​Id`|While the `Medication​​Request​.​Substitution​Reason​Code​Id` field records what type of substitution is restricted, the `Medication​​Request​.​Allowed​Substitution​Type​Code​Id` field records what type of substitution is allowed.|
|`Substitute​Restrict​Type​System​__c`|The system that defines whether a different drug can be dispensed from what was prescribed.|`Medication​​Request​.​Allowed​Substitution​Type​Code​Id`|While the `Medication​​Request​.​Substitution​Reason​Code​Id` field records what type of substitution is restricted, the `Medication​​Request​.​Allowed​Substitution​Type​Code​Id` field records what type of substitution is allowed.|

