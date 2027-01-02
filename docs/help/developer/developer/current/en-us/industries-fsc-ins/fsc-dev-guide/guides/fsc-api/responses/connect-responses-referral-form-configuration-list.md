---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 116422e8f8ad92e5df0234c261487620ed332fc24a8ce2bbc1a46878ab7835fd
title: Referral Form Configuration List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-configuration-list.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-configuration-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92219f5925aa39f6be57574d90a3c9d91813b9a24e582aece7abd0659f5a885d
products:
  - Financial Services
---

# Referral Form Configuration List

Output representation of a paginated list of referral form configuration records that match the request filters, along with metadata and the overall API response status.

## JSON Example


```nolang
{
  "success": true,
  "httpStatus": 200,
  "totalRecords": 2,
  "nextPageToken": null,
  "definitions": [
    {
      "id": "a0X5g000000ABcD",
      "name": "Standard Inbound Referral",
      "description": "Default form for inbound referrals",
      "isActive": true,
      "createdDate": "2026-01-15T10:30:00Z",
      "lastModifiedDate": "2026-02-20T14:45:00Z"
    },
    {
      "id": "a0X5g000000EFgH",
      "name": "Outbound Partner Referral",
      "description": null,
      "isActive": false,
      "createdDate": "2026-03-01T08:00:00Z",
      "lastModifiedDate": "2026-03-01T08:00:00Z"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`definitions`|[Referral Form Configuration](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-configuration.md)[]|List of referral form configuration records that match the request filters, with the details of each configuration.|Big, 67.0|67.0|
|`httpStatus`|Integer|HTTP status code that the API returns for the request.|Big, 67.0|67.0|
|`nextPageToken`|String|Opaque token that identifies the next page of results. Pass this value on the next request to continue paging. The value is `null` when there are no more records to return.|Big, 67.0|67.0|
|`success`|Boolean|Indicates whether the referral form configuration records are retrieved successfully (`true`) or not (`false`).|Big, 67.0|67.0|
|`totalRecords`|Integer|Total number of referral form configuration records returned in the `definitions` list.|Big, 67.0|67.0|

