---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 074ec53c0f2e75bfc3b0d0c751295e39f73fe763fdaddd40b6d03cc42776f6bc
title: RXR - Pharmacy Route Segment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-rxr.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 828cb28308e8497a3e259ced3a8328d687c2c5eb2f382cdcb32e7fa44fb5639a
products:
  - Life Sciences
---

# RXR - Pharmacy Route Segment

The Pharmacy Route Segment (RXR) HL7 segment maps primarily to the `PatientImmunization` and `PatientMedicationDosage` objects in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for RXR map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|RXR|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|RXR.1 - Route|<ul><li>`​​Patient​Immunization​.RouteId`</li><li>`Patient​​​Medication​Dosage​​.​RouteId`</li></ul>|Lookup: CodeSetBundle|N/A|
|RXR.2 - Site|<ul><li>`​​Patient​Immunization​.SiteId`</li><li>`Patient​​​Medication​Dosage​​.​SiteId`</li></ul>|Lookup: CodeSetBundle|N/A|
|RXR.4 - Administration Method|`Patient​​​Medication​Dosage​​.​MethodId`|Lookup: CodeSetBundle|N/A|

