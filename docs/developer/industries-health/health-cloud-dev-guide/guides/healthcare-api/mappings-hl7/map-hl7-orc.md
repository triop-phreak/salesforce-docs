---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4ac747d022671483333e11f5711c7aa57f023ed7a5d58eff62a86321ce93f7d
title: ORC - Common Order Segment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-orc.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-orc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ad2b36bc94e43fd121d79c2fc7f351db95d77507fd96b26351dd60ef82e6c68
products:
  - Life Sciences
---

# ORC - Common Order Segment

The Common Order Segment (ORC) HL7 segment maps primarily to the `ClinicalServiceRequest` and `MedicationRequest` objects in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for ORC map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|ORC|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|ORC.1 - Order Control|<ul><li>`​​Clinical​Service​Request​.Status`</li><li>`​​​Medication​​Request​.​Status`</li></ul>|Picklists|N/A|
|ORC.2 - Place Order Number|`Identifier`|Object|Place Order Number is created as an identifier record. This record will then reference the entity it belongs to using the ParentRecordId field.|
|ORC.3 - Fill Order Number|`Identifier`|Object|Fill Order Number is created as an identifier record. This record will then reference the entity it belongs to using the ParentRecordId field.|
|ORC.4 - Placer Group Number|`​​Clinical​Service​Request​.Service​Request​Group​Identifier​Id`|Lookup: Identifier|N/A|
|ORC.5 - Order Status|<ul><li>`​​Clinical​Service​Request​.Status`</li><li>`​​​Medication​​Request​.​Status`</li></ul>|Picklists|N/A|
|ORC.7 - Quantity/Timing|`Clinical​Service​Request​.Quantity​Numerator`|Double|N/A|
|ORC.7 - Quantity/Timing|`​​Clinical​Service​Request​.Quantity​Denominator`|Double|N/A|
|ORC.7 - Quantity/Timing|`Clinical​Service​Request​.Quantity​Numerator​Unit​Id`|Lookup: UnitOfMeasure|N/A|
|ORC.9 - Date and Time of Transaction|`Clinical​Service​Request​.Date​Signed`|DateTime|N/A|
|ORC.12 - Ordering Provider|`Clinical​Service​Request​.​Requester​Id`|Lookup: HealthcareProvider, Account, Asset|N/A|
|ORC.12 - Order Control Code Reason|<ul><li>`​​Clinical​Service​Request​.ReasonCodeId`</li><li>`​​​Medication​​Request​.​StatusReasonCodeId`</li></ul>|Lookup: CodeSetBundle|N/a|

