---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 584accb3b546208ce4576d31b931e4ece63f32cd1963b7a608c552716c49260d
title: RXC - Pharmacy Component Order Segment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-rxc.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7d6e06b798e27d19497f1c79459a7df8df50f7b13ad3116ceaae37585135eda
products:
  - Life Sciences
---

# RXC - Pharmacy Component Order Segment

The Pharmacy Component Order Segment (RXC) HL7 segment maps to the `Medication` and `MedicationRequest`objects in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for RXC map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|RXC|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|RXC.2 - Component Code|<ul><li>`Medication​.Medication​CodeId`</li><li>`MedicationRequest​.Medication​CodeId`</li></ul>|Lookup: CodeSetBundle|N/A|

