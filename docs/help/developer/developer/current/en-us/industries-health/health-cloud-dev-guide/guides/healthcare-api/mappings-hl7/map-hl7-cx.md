---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab321d7a62fcfd6c586337c1ecdb3c571b2791c94d71921f60d3a7fd3a13279e
title: CX - Extended Composite ID With Check Digit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-cx.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-cx.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dc4cc7f57068c1b2434b7086403b338730fc12055cc21b80718a6aaa5669840
products:
  - Life Sciences
---

# CX - Extended Composite ID With Check Digit

The Extended Composite ID With Check Digit (CX) HL7 segment maps to the `Identifier` object in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for CX map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|CX|Salesforce Field|Type|Notes|
|--|----------------|----|-----|
|CX.1 - ID|`Identifier.IdValue`|String|N/A|
|CX.4 - Assigning Authority|`Identifier.IssuingAuthority`|Lookup: Account|N/A|
|CX.5 - Identifier Type Code|`Identifier.IdType`|Lookup: CodeSet, CodeSet​Bundle|N/A|

