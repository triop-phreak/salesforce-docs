---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97fb13704860ab9219ad4aa87c873a39f58a66b270dfebe2fa1506d7cd0b4197
title: Dosage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-dosage.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-dosage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ded0f9389f1895a4c7924633412abc931f656861d942a9006d3e418dbbf84de
products:
  - Life Sciences
---

# Dosage

The `Dosage` FHIR resource maps to the `Patient​Medication​Dosage​` object in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [Dosage](https://www.hl7.org/fhir/dosage.html#Dosage) map to the fields in Salesforce.

|Dosage Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|---------------|----------------|----|:--------------------:|-----|
|`sequence`|`Patient​Medication​Dosage​.Sequence`|Double|0.1|N/A|
|`text`|`Patient​Medication​Dosage​.Comments`|String|0.1|Both `dosage​.text` and `dosage​.timing` are mapped to the `Patient​Medication​Dosage​.Comments` field in Salesforce.|
|`additional​Instruction`|`Patient​Medication​Dosage​.Additional​Instruction`|String|0.1|While FHIR defines `Dosage​.additional​Instruction` as a zero-to-many reference to code set bundle, the Salesforce implementation is a zero-to-one text field.|
|`patient​Instruction`|`Patient​Medication​Dosage​.Patient​Instruction`|String|0.1|N/A|
|`timing`|`Patient​Medication​Dosage​.Timing​Id`|String|0.1|N/A|
|`asNeeded​.asNeeded​Boolean`|`Patient​Medication​Dosage​.IsAs​Needed`|Boolean|0.1|N/A|
|`asNeeded​.asNeeded​Codeable​Concept`|N/A|N/A|N/A|Not supported|
|`site`|`Patient​Medication​Dosage​.SiteId`|Lookup: `CodeSet​Bundle`|0.1|N/A|
|`route`|`Patient​Medication​Dosage​.RouteId`|Lookup: `CodeSet​Bundle`|0.1|N/A|
|`method`|`Patient​Medication​Dosage​.MethodId`|Lookup: `CodeSet​Bundle`|0.1|N/A|
|`dose​And​Rate`|N/A|N/A|0.1|While FHIR defines `dosage​.dose​AndRate` as a zero-to-many block of child resources, the Salesforce implementation supports only a zero-to-one set of information per record.|
|`dose​And​Rate​.type`|`Patient​Medication​Dosage​.Dosage​Definition​Type`|Picklist|0.1|While FHIR defines `dosage​.dose​AndRate​.type` as a code set bundle, the Salesforce implementation is a picklist.|
|`dose​And​Rate​.dose`|`Patient​Medication​Dosage​.Dosage​Quantity​Type`|Picklist|0.1|A Salesforce-original field that determines whether the `dosage​.dose​AndRate​.dose` value in the record is a dose range or a dose quantity.|
|`dose​And​Rate​.dose`|`Patient​Medication​Dosage​.Dosage​Quantity​Numerator`|Double|0.1|Because Salesforce doesn’t support native quantity or range data types, the `dosage​.dose​AndRate​.dose` FHIR resource is flattened to a set of numerator, denominator, and unit fields.|
|`dose​And​Rate​.dose`|`Patient​Medication​Dosage​.Dosage​Quantity​Denominator`|Double|0.1|Because Salesforce doesn’t support native quantity or range data types, the `dosage​.dose​AndRate​.dose` FHIR resource is flattened to a set of numerator, denominator, and unit fields.|
|`dose​And​Rate​.dose`|`Patient​Medication​Dosage​.Dosage​UnitId`|Lookup: `UnitOf​Measure`|0.1|Because Salesforce doesn’t support native quantity or range data types, the `dosage​.dose​AndRate​.dose` FHIR resource is flattened to a set of numerator, denominator, and unit fields.|
|`doseAnd​Rate​.rate`|`Patient​Medication​Dosage​.Dosage​Rate​Type`|Picklist|0.1|A Salesforce-original field that determines whether the `dosage​.doseAnd​Rate​.rate` value in the record is a simple frequency, frequency range, or frequency ratio.|
|`doseAnd​Rate​.rate`|`Patient​Medication​Dosage​.Dosage​Rate​Numerator`|Double|0.1|Because Salesforce doesn’t support native quantity, range, or ratio data types, the `dosage​.doseAnd​Rate​.dose` FHIR resource is flattened to a set of numerator, denominator, and unit fields.|
|`doseAnd​Rate​.rate`|`Patient​Medication​Dosage​.Dosage​Rate​Denominator`|Double|0.1|Because Salesforce doesn’t support native quantity, range, or ratio data types, the `dosage​.doseAnd​Rate​.dose` FHIR resource is flattened to a set of numerator, denominator, and unit fields.|
|`doseAnd​Rate​.rate`|`Patient​Medication​Dosage​.Dosage​Rate​UnitId`|Lookup: `UnitOf​Measure`|0.1|Because Salesforce doesn’t support native quantity, range, or ratio data types, the `dosage​.doseAnd​Rate​.dose` FHIR resource is flattened to a set of numerator, denominator, and unit fields.|
|`doseAnd​Rate​.maxDose​Per​Period`|N/A|N/A|N/A|Not supported|
|`doseAnd​Rate​.max​DosePer​Administration`|N/A|N/A|N/A|Not supported|
|`doseAnd​Rate​.max​Dose​Per​Lifetime`|N/A|N/A|N/A|Not supported|

**See Also**  


-   [PatientMedicationDosage](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-patientmedicationdosage.md)

