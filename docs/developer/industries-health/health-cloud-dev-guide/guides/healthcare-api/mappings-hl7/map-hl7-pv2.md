---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34403181b02891bbe01a05f079b1c09b39220ef486e000866be9d692875af67b
title: PV2 - Patient Visit - Additional Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-pv2.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-pv2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91551a4cbe390d2eb67aa77a555fffc23a0733883cc17bdcb215a34f2d28d4d7
products:
  - Life Sciences
---

# PV2 - Patient Visit - Additional Information

The Patient Visit - Additional Information (PV2) HL7 segment maps primarily to the `ClinicalEncounter` object in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for PV2 map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|PV2|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|PV2.3 - Admit Reason|`​​Clinical​Encounter​​Reason​.​Reason​CodeId`|Lookup: CodeSetBundle|N/A|
|PV2.7 - Visit User Code|`ClinicalAlert.CodeId`|Lookup: CodeSetBundle|N/A|
|PV2.11 - Actual Length of Inpatient Stay|`​​Clinical​Encounter​​.​Duration`|Double|N/A|
|PV2.11 - Actual Length of Inpatient Stay|`Clinical​Encounter​​.​Duration​UnitId`|Lookup: UnitOfMeasure|N/A|
|PV2.25 - Patient Status Code|`Clinical​Encounter​​.​PriorityId`|Lookup: CodeSetBundle|N/A|

