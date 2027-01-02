---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d6ab36499a9f169447dcf735a0563abf07f2e35285c6473739dfa3454df220c
title: XTN - Extended Telecommunication Number
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-xtn.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-xtn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fefcd9fdcbcb8b8795428ba99f4777ed501e3b3e4336b3d9fada5c3ad1155bc
products:
  - Life Sciences
---

# XTN - Extended Telecommunication Number

The Extended Telecommunication Number (XTN) HL7 segment maps to the `ContactPointPhone` object in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for XTN map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|XTN|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|XTN.1 - Telephone Number|`ContactPointPhone.Telephone​Number`|Phone|N/A|
|XTN.2 - Telecommunication Use Code|`Contact​Point​Phone​.Usage​Type`|Picklist|N/A|
|XTN.2 - Telecommunication Use Code|`Contact​Point​Email​.Usage​Type`|Picklist|N/A|
|XTN.3 - Telecommunication Equipment Type|`Contact​Point​Phone​.Phone​Type`|Picklist|N/A|
|XTN.4 - Email Address|`Contact​Point​Email​.EmailAddress`|Email|N/A|
|XTN.6 - Area/City Code|`Contact​Point​Phone​.AreaCode`|String|Some systems may break down the phone number into multiple components, such as country code, area code, local number, extension, and so on. In such cases, the full number may have to be assembled.|
|XTN.8 - Extension|`Contact​Point​Phone​.ExtensionNumber`|String|N/A|

