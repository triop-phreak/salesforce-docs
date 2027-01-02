---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3db78d0021377f807b3bf0cf0694952cc593b53267e66be89d5b878f7f4535ca
title: CE - Coded Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-ce.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-ce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d238a8adc8d17c0edf8b066c6050a369d191e3e4a7db0181b1257012da12e15
products:
  - Life Sciences
---

# CE - Coded Element

The Coded Element (CE) HL7 segment maps to the `CodeSet` object in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for CE map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|CE|Salesforce Field|Type|Notes|
|--|----------------|----|-----|
|CE.1 - Identifier|`CodeSet.Code`|String|N/A|
|CE.2 - Text|`CodeSet.Name`|String|N/A|
|CE.2 - Text|`CodeSet​Bundle.Name`|String|N/A|
|CE.3 - Name of Coding System|`CodeSet.Source​System`|String|N/A|

