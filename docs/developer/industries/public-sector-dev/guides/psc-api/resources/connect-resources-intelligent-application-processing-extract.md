---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c4deb45fe76009d49d333759452df9ad6653ee51b2c4aaa3bd47c39e1536253
title: Intelligent Application Processing Extract (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-intelligent-application-processing-extract.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-intelligent-application-processing-extract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a91d557c51edc7b32294aeffb3c0975b7507245c934cf5029d72dc43d89a52c
products:
  - Public Sector
---

# Intelligent Application Processing Extract (POST)

Extract data from an uploaded file and create a DCI record.

## Resource


```nolang
/connect/intelligent-application-processing/extract
```

## Available Version

67.0

## HTTP Methods

POST

**See Also**  


-   [File Extract Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-file-extract-input.md)

-   [File Extract](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-file-extract.md)

## Request Body for POST

[File Extract Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-file-extract-input.md)

## Response Body for POST

[File Extract](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-file-extract.md)

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`fileExtractInputRepresentation`|Object|Input for extracting data from an uploaded file. Provide the content version ID of the file and the Intelligent Document Processing (IDP) configuration to use for extraction. Optionally, include a context record ID, document type, and status to create a Document Checklist Item (DCI) record.|Required|67.0|

