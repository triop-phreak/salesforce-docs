---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef363e1f15bcf2daddff52d420968a5de27a53dcb8deb8cfbf6655b975745326
title: Flexible Hierarchy Root Records Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-root-records.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-root-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47af34c847ae34fa001e04d43e7cffcccddf1c358642f16bf7c522b3700c0e8d
products:
  - Financial Services
---

# Flexible Hierarchy Root Records Response

Output representation of the root records that match the root filter defined on a relationship graph definition, grouped by whether each record already has a hierarchy or not.

## JSON Example


```nolang
{
  "rootObjectApiName": "Account",
  "rootRecordsWithoutHierarchy": [
    {
      "id": "001xx000003GZ39AAG",
      "name": "Name1"
    },
    {
      "id": "001xx000003GZ40AAH",
      "name": "Name2"
    },
    {
      "id": "001xx000003GZ41AAI",
      "name": "Name3"
    }
  ],
  "rootRecordsWithHierarchy": [
    {
      "id": "001xx000003GZ42AAJ",
      "name": "Name4"
    }
  ],
  "hasMoreRecords": true,
  "responseStatus": {
    "statusCode": 200,
    "message": "Root records were retrieved."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasMoreRecords`|Boolean|Indicates whether more matching records are available beyond the current page (`true`) or not (`false`).|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|HTTP status code and message for the request.|Big, 68.0|68.0|
|`rootObjectApiName`|String|API name of the object that contains the matching root records.|Big, 68.0|68.0|
|`rootRecordsWithHierarchy`|[Flexible Hierarchy Root Record Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-root-record.md)[]|List of root records that match the root filter and already have a hierarchy. Each record includes its ID and name.|Big, 68.0|68.0|
|`rootRecordsWithoutHierarchy`|[Flexible Hierarchy Root Record Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-root-record.md)[]|List of root records that match the root filter and don't have a hierarchy. Each record includes its ID and name.|Big, 68.0|68.0|

