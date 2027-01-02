---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19ae9130e64a379ddaaf5608da64f1d40af9b324f894ff040d7dc860af5bf3e7
title: File Extract Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-file-extract-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-file-extract-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdc95932cfbbd8dc2acee49327de14ea7a321d193f96f8aaef65312831ee7060
products:
  - Public Sector
---

# File Extract Input

Extract data from a file and create a DCI record.

## JSON Example

No content provided

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentVersionId`|String|Content version ID of the file to extract data from.|Required|67.0|
|`documentType`|String|Document type of the file to use for DCI record creation.|Optional|67.0|
|`idpConfigName`|String|API name of the IDP configuration to use for extraction.|Required|67.0|
|`recordId`|String|Context record ID.|Optional|67.0|
|`status`|String|Status of the created DCI record.|Optional|67.0|

**See Also**  


-   [Intelligent Application Processing Extract (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/resources/connect-resources-intelligent-application-processing-extract.md)

