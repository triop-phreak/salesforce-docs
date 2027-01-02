---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a73144105cc1d302c35a7d31d7f135a7016e6db6b4a047f9593bf16bc46b4f9c
title: Flexible Hierarchy Record Search Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-record-search.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-record-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44ecab9f1e86224027847d97111ced373bde901a8957dde4dd1f0adf8d98854a
products:
  - Financial Services
---

# Flexible Hierarchy Record Search Response

Output representation of the org records that match the record search criteria for a relationship graph definition, along with the status of the request.

## JSON Example


```nolang
{
  "records": [
    {
      "id": "001xx000003GZ39AAG",
      "name": "Acme Corporation",
      "type": "Account"
    },
    {
      "id": "001xx000003GZ40AAH",
      "name": "Acme Financial Group",
      "type": "Account"
    }
  ],
  "responseStatus": {
    "statusCode": 200,
    "message": "Records were retrieved."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`records`|[Flexible Hierarchy Record Search Record Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-record-search-record.md)[]|List of records of the specified object type whose name matches the search text. Each record includes its ID, name, and object API name.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|HTTP status code and message for the request.|Big, 68.0|68.0|

