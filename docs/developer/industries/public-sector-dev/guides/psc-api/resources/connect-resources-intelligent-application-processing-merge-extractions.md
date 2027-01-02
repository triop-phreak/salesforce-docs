---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f3fdff5263b2099da15aba90742b235f0fe215b60820e480a048e98a3a9873d
title: Intelligent Application Processing Merge Extractions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-intelligent-application-processing-merge-extractions.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-intelligent-application-processing-merge-extractions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a66c4db5cd7a28d5a0d41848b6b2ba52ca0f9b154c295c651c636dfccdcb6b8d
products:
  - Public Sector
---

# Intelligent Application Processing Merge Extractions (POST)

Merge extracted data from multiple documents.

## Resource


```nolang
/connect/intelligent-application-processing/merge-extractions
```

## Available Version

67.0

## HTTP Methods

POST

**See Also**  


-   [Merge Extractions Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-merge-extractions-input.md)

-   [Merge Extractions](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-merge-extractions-output.md)

## Request Body for POST

[Merge Extractions Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-merge-extractions-input.md)

## Response Body for POST

[Merge Extractions](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-merge-extractions-output.md)

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`mergeExtractionsInputRepresentation`|Object|Input for merging extracted content from multiple documents. Provide the extracted data returned by the Intelligent Application Processing Extract resource, along with the Intelligent Document Processing (IDP) configuration to use for the merge.|Required|68.0|

