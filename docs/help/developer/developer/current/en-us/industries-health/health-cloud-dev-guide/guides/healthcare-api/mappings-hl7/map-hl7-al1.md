---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46fc0b34567303574cbce0ccf3cf5b1334f01cc605354d00a191b40f36bd2f33
title: AL1 - Patient Allergy Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-al1.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-al1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae8b7e9ebe8de1733d6dd165b120d2b6c29ec665c033c0a6ede293aadb3834db
products:
  - Life Sciences
---

# AL1 - Patient Allergy Information

The Patient Allergy Information (AL1) HL7 segment maps to the `AllergyIntolerance` object in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for AL1 map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|AL1|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|AL1.2 - Allergy Type|`AllergyIntolerance.Category`|Picklist|N/A|
|AL1.3 - Allergy Code/Mnemonic/ Description|`AllergyIntolerance.CodeId`|Lookup: CodeSetBundle|N/A|
|AL1.4 - Allergy Severity|`Patient​Health​Reaction​.Severity`|Picklist|N/A|
|AL1.5 - Allergy Reaction|`Patient​Health​Reaction​.Manifested​SymptomId`|Lookup: CodeSetBundle|N/A|
|AL1.6 - Identification Date|`onset​.onset​Date​Time`|DateTime|N/A|

