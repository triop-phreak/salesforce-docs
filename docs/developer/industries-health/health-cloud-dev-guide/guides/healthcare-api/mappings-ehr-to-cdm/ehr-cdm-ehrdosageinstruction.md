---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37a8f23b2278b9be1c10f49ab2c1c965a5316a17944c7bda7c9590cbd5b88298
title: EhrDosageInstruction__c to PatientMedicationDosage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrdosageinstruction.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrdosageinstruction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cd5d1bf7d5dec89a2a89798a653942f442e26393bb9f344466ec89cbe4d5bad
products:
  - Health
---

# EhrDosageInstruction__c to PatientMedicationDosage

Fields in EhrDosageInstruction__c map to PatientMedicationDosage in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Additional​Instruction​__c`|Additional dosage instructions such as “Take with food.”|`Patient​Medication​Dosage​.Additional​Instruction`|N/A|
|`Additional​Instruction​Code__c`|The system-defined code that represents additional dosage instructions.|Not Supported|N/A|
|`Additional​Instruction​Label__c`|The human-readable label that represents additional dosage instructions.|Not Supported|N/A|
|`Additional​Instruction​System__c`|The system that defines additional dosage instructions.|Not Supported|N/A|
|`AsNeeded​__c`|Whether a medication is taken only when needed within the specified schedule (`true`) or at every scheduled dose (`false`). The default checkbox value is deselected.|`Patient​Medication​Dosage​.IsAs​Needed`|N/A|
|`AsNeeded​Code__c`|The system-defined code that represents whether a medication is taken only when needed within the specified schedule rather than at every scheduled dose.|Not Supported|N/A|
|`AsNeeded​Label__c`|The human-readable label that represents whether a medication is taken only when needed within the specified schedule rather than at every scheduled dose.|Not Supported|N/A|
|`AsNeeded​System__c`|The system that defines whether a medication is taken only when needed within the specified schedule rather than at every scheduled dose.|Not Supported|N/A|
|`Dose​Quantity​Unit__c`|The unit of measurement in the amount of medication that was dispensed.|`Patient​Medication​Dosage​.Dosage​UnitId`|N/A|
|`Dose​Quantity​Value__c`|The amount of medication that was dispensed.|`Patient​Medication​Dosage​.Dosage​Quantity​Numerator`|N/A|
|`Dose​Quantity​Value__c`|The amount of medication that was dispensed.|`Patient​Medication​Dosage​.Dosage​Quantity​Denominator`|N/A|
|`EhrPatient​__c`|The individual receiving healthcare services.|Not Supported|In the clinical data model and FHIR R4, dosage is defined for a medication statement, and then that statement is connected to the patient. There is no direct reference between a dosage and a patient.|
|`Instruction​__c`|A long text description of how a medication is to be used by a patient.|`Patient​Medication​Dosage​.Patient​Instruction`|N/A|
|`IsRestricted​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not Supported|N/A|
|`IsVisible​OnPatient​Card__c`|Indicates whether or not this field appears on the patient card.|Not Supported|N/A|
|`MaxDose​PerPeriod​Amount​Unit__c`|The unit of measurement in the maximum total quantity of a therapeutic substance that can be administered to a subject over a period of time.|`Patient​Medication​Dosage​.Dosage​UnitId`|N/A|
|`MaxDose​PerPeriod​Amount​Value__c`|The maximum total quantity of a therapeutic substance that can be administered to a subject over a period of time.|Not Supported|N/A|
|`MaxDose​PerPeriod​Denominator​Unit__c`|The unit of measurement in the denominator of the maximum total quantity of a therapeutic substance that can be administered to a subject over a period of time.|Not Supported|N/A|
|`MaxDose​PerPeriod​Denominator​Value__c`|The denominator in the maximum total quantity of a therapeutic substance that can be administered to a subject over a period of time.|Not Supported|N/A|
|`MaxDose​PerPeriod​Numerator​Unit__c`|The unit of measurement in the numerator of the maximum total quantity of a therapeutic substance that can be administered to a subject over a period of time.|Not Supported|N/A|
|`MaxDosePerPeriodNumeratorValue__c`|The numerator in the maximum total quantity of a therapeutic substance that can be administered to a subject over a period of time.|Not Supported|N/A|
|`MaxDose​PerPeriod​TimeUnit​__c`|The unit of measurement of time in the maximum total quantity of a therapeutic substance that can be administered to a subject over a period of time.|Not Supported|N/A|
|`MaxDose​PerPeriod​TimeValue​__c`|The time value in the maximum total quantity of a therapeutic substance that can be administered to a subject over a period of time.|Not Supported|N/A|
|`Medication​Prescription​__c`|An order for supply of a medication and the instructions for administration of the medicine to a patient. Lookup to EhrMedicationPrescription__c.|`Patient​Medication​Dosage​.Parent​RecordId`|N/A|
|`Medication​Statement​__c`|A record of the medication that the patient takes or that was given to the patient, where the record is the result of a report from the patient or another clinician. Lookup to EhrMedicationStatement__c.|`Patient​Medication​Dosage​.Parent​RecordId`|N/A|
|`Method​Code__c`|The system-defined code that represents the method by which a medication is introduced into or onto the body, most commonly used for injections.|`Patient​Medication​Dosage​.MethodId`|The clinical data model uses a code set reference to specify method.|
|`Method​Label__c`|The human-readable label that represents the method by which a medication is introduced into or onto the body, most commonly used for injections.|`Patient​Medication​Dosage​.MethodId`|The clinical data model uses a code set reference to specify method.|
|`Method​System__c`|The system that defines the method by which a medication is introduced into or onto the body, most commonly used for injections.|`Patient​Medication​Dosage​.MethodId`|The clinical data model uses a code set reference to specify method.|
|`Name`|The EHR dosage instruction ID. Limit: 255 characters.|`Patient​Medication​Dosage​.Name`|In the clinical data model, the name field is an autonumber field.|
|`Rate​Denominator​__c`|The denominator in the speed at which the substance is introduced into the subject, typically the rate for an infusion. An example rate is 200ml in 2 hours.|`Patient​Medication​Dosage​.Dosage​Rate​Denominator`|N/A|
|`Rate​Numerator​__c`|The numerator in the speed at which the substance is introduced into the subject, typically the rate for an infusion. An example rate is 200ml in 2 hours.|`Patient​Medication​Dosage​.Dosage​Rate​Numerator`|N/A|
|`Route​Code​__c`|The system-defined code that represents the route or physiological path of administration of a therapeutic agent into or onto a subject.|`Patient​Medication​Dosage​.RouteId`|The clinical data model uses a code set reference to specify route.|
|`Route​Label​__c`|The human-readable label that represents the route or physiological path of administration of a therapeutic agent into or onto a subject.|`Patient​Medication​Dosage​.RouteId`|The clinical data model uses a code set reference to specify route.|
|`Route​System​__c`|The system that defines the route or physiological path of administration of a therapeutic agent into or onto a subject.|`Patient​Medication​Dosage​.RouteId`|The clinical data model uses a code set reference to specify route.|
|`Site​Code​__c`|The system-defined code that specifies the anatomic site where the medication first enters the body.|`Patient​Medication​Dosage​.SiteId`|The clinical data model uses a code set reference to specify site.|
|`Site​Label​__c`|The human-readable label that specifies the anatomic site where the medication first enters the body.|`Patient​Medication​Dosage​.SiteId`|The clinical data model uses a code set reference to specify site.|
|`Site​System​__c`|The system that defines the anatomic site where the medication first enters the body.|`Patient​Medication​Dosage​.SiteId`|The clinical data model uses a code set reference to specify site.|
|`Source​System​__c`|The external system of record.|`Patient​Medication​Dosage​.Source​System`|N/A|
|`Source​System​Modified​__c`|The ID of the record in the source system.|`Patient​Medication​Dosage​.Source​System`|N/A|
|`Supplemental​Instructions​__c`|The date and time when the record was last modified in the source system.|`Patient​Medication​Dosage​.Source​System​Identifier`|N/A|
|`Timing​Period__c`|The defined period of time.|`Activity​Timing`|Timing information specified using `Activity​Timing` records that reference the `Patient​Medication​Dosage` record as their parent record.|
|`Timing​Period​End__c`|The last day of the time period.|`Activity​Timing`|Timing information specified using `Activity​Timing` records that reference the `Patient​Medication​Dosage` record as their parent record.|
|`Timing​Period​Start__c`|The first day of the time period.|`Activity​Timing`|Timing information specified using `Activity​Timing` records that reference the `Patient​Medication​Dosage` record as their parent record.|

