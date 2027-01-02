---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a492a540c768c422f3aaef229370159c3d5f21e1073228e112d94f68a063a29
title: RXE - Pharmacy Encoded Order Segment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-rxe.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2b2862c961af61ba8bd40343d0dcdd49d9e71748654e7ccb87a71319d059656
products:
  - Life Sciences
---

# RXE - Pharmacy Encoded Order Segment

The Pharmacy Encoded Order Segment (RXE) HL7 segment maps primarily to the `Medication` object in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for RXE map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|RXE|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|RXE.2 - Give Code|`Medication​.Medication​CodeId`|Lookup: CodeSetBundle|N/A|
|RXE.2 - Give Dosage Form|`Medication​.Medication​FormId`|Lookup: CodeSetBundle|N/A|

