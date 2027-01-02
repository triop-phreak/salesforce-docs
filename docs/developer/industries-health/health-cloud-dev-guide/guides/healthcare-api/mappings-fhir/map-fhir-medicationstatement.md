---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f25e90731c6ac29a0fa68ca981d02b8ec2d36ddb1e76bdbfc0e4eba62848234
title: Medication​Statement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-medicationstatement.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-medicationstatement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d37d49fe459a8bb0915e3425234a0ca5124df144a7bb174e059de73067d53b89
products:
  - Life Sciences
---

# Medication​Statement

The `medication​Statement` FHIR resource maps to the `Medication​Statement` object in Salesforce​.

## FHIR V4​.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [medication​Statement](https://www.hl7.org/fhir/medicationstatement.html) map to the fields in Salesforce​.

|Medication ​Statement ​Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|-------------------------------|----------------|----|:--------------------:|-----|
|`identifier`|`Identifier`|Object|0​.M|The identifier information for a medication statement is represented as `Identifier` records that reference the `Medication​Statement` record using their `Identifier​.Parent​RecordId` field​.|
|`basedOn`|`Medication​Statement​.Medication​RequestId`|Lookup: `Medication​Request`|0​.1|While FHIR defines `medication​Statement​.basedOn` as a zero-to-many resource, the Salesforce implementation of `Medication​Statement​.Medication​RequestId` is zero-to-one​.<br/> The Salesforce implementation doesn’t support references to care plan or service request records​.|
|`partOf`|`Medication​Statement​.Parent​Medication​Statement​Id`|Lookup: `Medication​Statement`|0​.1|The Salesforce implementation of `medication​Request​.partOf` is flattened into three separate references​.<br/> ​References to medication administration and medication dispense records are not supported​.<br/> While FHIR defines `medication​Statement​.partOf` as a zero-to-many resource, the Salesforce implementation is zero-to-one for each of the flattened fields​.|
|`partOf`|`Medication​Statement​.ProcedureId`|Lookup: `Patient​Medical​Procedure`|0​.1|The Salesforce implementation of `medication​Request​.partOf` is flattened into three separate references​.<br/> ​References to medication administration and medication dispense records are not supported​.<br/> While FHIR defines `medication​Statement​.partOf` as a zero-to-many resource, the Salesforce implementation is zero-to-one for each of the flattened fields​.|
|`partOf`|`Medication​Statement​.Care​Observation​Id`|Lookup: `Care​Observation`|0​.1|The Salesforce implementation of `medication​Request​.partOf` is flattened into three separate references​.<br/> ​References to medication administration and medication dispense records are not supported​.<br/> While FHIR defines `medication​Statement​.partOf` as a zero-to-many resource, the Salesforce implementation is zero-to-one for each of the flattened fields​.|
|`status`|`Medication​Statement​.​Status`|Picklist|1​.1|While FHIR defines `Medication​Statement​.status` as a code set bundle, the Salesforce implementation of `Medication​Statement​.​Status` is picklist​.|
|`status​Reason`|`Medication​Statement​.​Status​Reason​CodeId`|Lookup: `​CodeSet​Bundle`|0​.1|N/A|
|`category`|`Medication​Statement​.Delivery​Setting`|Picklist|0​.1|While FHIR defines `Medication​Statement​.category` as a code set bundle, the Salesforce implementation is a picklist​.|
|`medication​.medication​Codeable​Concept`|`Medication​Statement​.Medication​CodeId`|Lookup: `​CodeSet​Bundle`|0​.1|While the individual fields `Medication​Statement​.Medication​CodeId` and `Medication​Statement​.MedicationId` are zero-to-one references, the set {`Medication​Statement​.Medication​CodeId`, `Medication​Statement​.MedicationId`} is a one-to-one resource​.|
|`medication​.medication​Reference`|`Medication​Statement​.MedicationId`|Lookup: `Medication`|0​.1|While the individual fields `Medication​Statement​.Medication​CodeId` and `Medication​Statement​.MedicationId` are zero-to-one references, the set {`Medication​Statement​.Medication​CodeId`, `Medication​Statement​.MedicationId`} is a one-to-one resource​.|
|`subject`|`Medication​Statement​.PatientId`|Master-Detail ​Reference: `Account`|1​.1|Only references to patients are supported​.|
|`context`|`Medication​Statement​.Clinical​EncounterId`|Lookup: `Clinical​Encounter`|0​.1|Only references to encounters are supported​.|
|`effective​.effective​Date​Time`|`Medication​Statement​.Start​Date​Time`|DateTime|0​.1|The `Medication​Statement​.Start​Date​Time` field is used as both the Salesforce counterpart for `medication​Statement​.effective​.effective​Date​Time` and the start date field for `medication​Statement​.effective​.effective​Period`​.|
|`effective​.effective​Period`|`Medication​Statement​.Start​Date​Time`|Date​Time|0​.1|Because Salesforce doesn’t support a native period data type, the implementation of `medication​Statement​.effective​.effective​Period` is flattened into a set of start and end dates​.|
|`effective​.effective​Period`|`Medication​Statement​.End​Date​Time`|Date​Time|0​.1|Because Salesforce doesn’t support a native period data type, the implementation of `medication​Statement​.effective​.effective​Period` is flattened into a set of start and end dates​.|
|`date​Asserted`|`Medication​Statement​.Assertion​Date​Time`|Date​Time|0​.1|N/A|
|`information​Source`|`Medication​Statement​.​Statement​SourceId`|Polymorphic Lookup: `Account`, `Healthcare​Provider`|0​.1|N/A|
|`derived​From`|N/A|N/A|N/A|Not supported|
|`reason​Code`|`Medication​Statement​.Medication​Reason​CodeId`|Lookup: `​CodeSet​Bundle`|0​.1|While FHIR defines `Medication​Statement​.reason​Code` as a zero-to-many resource, the Salesforce implementation is zero-to-one​.|
|`reason​Reference`|`Medication​Statement​.Medication​ReasonId`|Polymorphic Lookup: `Health​Condition`, `Care​Observation`|0​.1|While FHIR defines `Medication​Statement​.reason​Reference` as a zero-to-many resource, the Salesforce implementation is zero-to-one​.<br/> Only references to condition and observation records are supported​.|
|`note`|N/A|N/A|N/A|Not supported|
|dosage|`Patient​Medication​Dosage`|Object|0​.M|The dosage information for a medication statement is represented as `Patient​Medication​Dosage` records that reference the `Medication​Statement` record using their `Patient​Medication​Dosage​.Parent​RecordId` field​.|

**See Also**  


-   [MedicationStatement](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-medicationstatement.md)

