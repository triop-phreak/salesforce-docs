---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5151aef8cac4884d3db0a330e4efac2bfb3b0ea8fd52fe90aeeaeae7926af013
title: Merge Extractions Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-merge-extractions-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-merge-extractions-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f26f5ec1ee2f80d2a8cf12c699cefd805813a40dabddd929a9fed935eab85f5
products:
  - Public Sector
---

# Merge Extractions Input

Input for merging extracted content from multiple documents.

## JSON Example


```nolang
{
  "extractedContent": [

    "{\"FirstName\":{\"value\":\"John\",\"type\":\"string\"},\"LastName\":{\"value\":\"marshall\",\"type\":\"string\"},\"Addresses\":{\"type\":\"array\",\"value\":[{\"type\":\"object\",\"value\":{\"State\":{\"type\":\"string\",\"value\":\"California\"},\"City\":{\"type\":\"string\",\"value\":\"Downtown\"},\"PinCode\":{\"type\":\"string\",\"value\":\"40001\"},\"Addressline\":{\"type\":\"string\",\"value\":\"42ParkAvenue\"}}}]}}",

    "{\"FirstName\":{\"value\":\"Mary\",\"type\":\"string\"},\"LastName\":{\"value\":\"marshall\",\"type\":\"string\"}}"
  ],
  "idpConfigName": "Member_Details"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`extractedContent`|String[]|Array of extracted data objects to merge, each as a JSON string. Provide the `extractedData` values returned by the Intelligent Application Processing Extract resource — one per document.|Required|68.0|
|`idpConfigName`|String|API name of the Intelligent Document Processing (IDP) configuration that Unstructured Document Processing (UDP) uses to merge the extracted data.|Required|68.0|

**See Also**  


-   [Intelligent Application Processing Merge Extractions (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/resources/connect-resources-intelligent-application-processing-merge-extractions.md)

