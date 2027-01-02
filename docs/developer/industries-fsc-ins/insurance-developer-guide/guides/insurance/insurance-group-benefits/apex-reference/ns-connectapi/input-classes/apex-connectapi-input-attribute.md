---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5dd0a9c2bf2b2b7d1a7c223fa2b4231e35e4fcb2ea9ff53383963e705344c48
title: ConnectApi.AttributeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca8b9ff7bbf69b67a6b6ab73e97f85f967d52aa38a1242e3cc3fe99e5eb8dfd
products:
  - Insurance
---

# ConnectApi.AttributeInputRepresentation

Input representation for Group Census Member Plan attribute.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeCode`|String|Code of the attribute definition to override.|Required if you want to add attributes to a standard or off-contract coverage|68.0|
|`attributeValue`|String|Value to apply for the attribute.|Required if `attributeCode` is specified|68.0|

