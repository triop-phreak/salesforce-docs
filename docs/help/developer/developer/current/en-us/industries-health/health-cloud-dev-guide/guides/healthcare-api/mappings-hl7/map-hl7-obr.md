---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 983cb4c7783f1091aab643572b956455af70af8ab1edb8fe517370dd1d19f273
title: OBR - Observation Request Segment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-obr.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-obr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: defd05545caecab68f266cf265399270c9ec525ee607ff9bbc25ecccc7957052
products:
  - Life Sciences
---

# OBR - Observation Request Segment

The Observation Request Segment (OBR) HL7 segment maps primarily to the `ClinicalServiceRequest`, `DiagnosticSummary`, and `PatientMEdicalProcedure` objects in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for OBR map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|OBR|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|OBR.2 - Place Order Number|`Identifier`|Object|Place Order Number is created as an identifier record. This record will then reference the entity it belongs to using the ParentRecordId field.|
|OBR.3 - Fill Order Number|`Identifier`|Object|Fill Order Number is created as an identifier record. This record will then reference the entity it belongs to using the ParentRecordId field.|
|OBR.4 - Universal Service Id|<ul><li>`​​Clinical​Service​Request​.​Request​Code​Id`</li><li>`​​​Patient​Medical​​Procedure​.​CodeId`</li><li>`​​​Diagnostic​Summary​.​CodeId`</li></ul>|Lookup: CodeSetBundle|`N/A`|
|OBR.5 - Order Status|<ul><li>`​​Clinical​Service​Request​.Status`</li><li>`​​​Medication​​Request​.​Status`</li></ul>|Picklists|N/A|
|OBR.7 - Observation Date/Time|`Patient​Medical​​Procedure​.Start​Date`|Double|N/A|
|OBR.16 - Ordering Provider|`Clinical​Service​Request​.​Requester​Id`|Lookup: HealthcareProvider, Account, Asset|N/A|
|OBR.22 - Results Rpt/Status Chng - Date/Time|`​​​Diagnostic​Summary​.​IssuedDateTime`|DateTime|N/a|
|OBR.24 - Diagnostic Service Section ID|<ul><li>`​​Clinical​Service​Request​.CategoryId`</li><li>`​​​Diagnostic​Summary​.​CategoryId`</li></ul>|<ul><li>Lookup: CodeSetBundle</li><li>Picklist</li></ul>|N/A|
|OBR.25 - Result Status|<ul><li>`​​Patient​Medical​​Procedure​.Status`</li><li>`​​​Diagnostic​Summary​.​Status`</li></ul>|Picklist|N/A|
|OBR.27 - Quantity/Timing|`Clinical​Service​Request​.Quantity​Numerator`|Double|N/A|
|OBR.27 - Quantity/Timing|`​​Clinical​Service​Request​.Quantity​Denominator`|Double|N/A|
|OBR.27 - Quantity/Timing|`Clinical​Service​Request​.Quantity​Numerator​Unit​Id`|Lookup: UnitOfMeasure|N/A|
|OBR.31 - Reason For Study|`​​Patient​Medical​​Procedure​.ReasonCodeId`|Lookup: CodeSetBundle|N/A|
|OBR-32 - Principal Result Interpreter|`​​​Diagnostic​Summary​.​InterpretedById`|Lookup: CarePerformer|N/A|

