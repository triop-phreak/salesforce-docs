---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df0d9387ff74a6bdb114c78bbcbf00fe844beb4d754bc874bb20f54c87f69d6b
title: XPN - Extended Person Name
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-xpn.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-xpn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18b84674772294af4b63d7d59127eb60e747055659a990290b4352b02fa3de48
products:
  - Life Sciences
---

# XPN - Extended Person Name

The Extended Person Name (XPN) HL7 segment maps to the `PersonName` object in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for XPN map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|XPN|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|XPN.1 - Family Name|`PersonName.LastName`|String|In cases where a person has a middle name, `PersonName.LastName` is supposed to store a combination of the middle name and the last name.|
|XPN.2 - Given Name|`PersonName.FirstName`|String|N/A|
|XPN.3 - Middle Initial or Name|N/A|N/A|This attribute isn’t implemented in `PersonName`. In cases where a person has a middle name, `PersonName.LastName` is supposed to store a combination of the middle name and the last name.|
|XPN.4 - Suffix|`PersonName.Suffix`|String|N/A|
|XPN.5 - Prefix|`PersonName.Prefix`|String|N/A|
|XPN.6 - Degree|N/A|N/A|This attribute isn’t implemented in `PersonName`.|
|XPN.7 - Name Type Code|`PersonName.NameUsageType`|Dynamic Picklist|While HL7 defines XPN.7 as a code, Salesforce implements `PersonName.NameUsageType` as a dynamic picklist.|

