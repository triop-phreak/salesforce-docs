---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 696291d07e64a89dac8f4b5ad75b5257094b30875837603e4dd24d8663fc1b1f
title: Referral Detail Card Layout List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-card-layout-list.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-layout-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4fb737b120c444256885e45591dce55730137b78efdce7f1a224ff2308eb136
products:
  - Financial Services
---

# Referral Detail Card Layout List

Output representation of a paginated list of referral card layout records that match the request filters, along with metadata and the overall API response status.

## JSON Example


```nolang
{
  "isSuccess": true,
  "httpStatusCode": 200,
  "totalRecords": 2,
  "nextPageToken": null,
  "layouts": [
    {
      "layoutId": "a0X5g000000ABcD",
      "name": "Standard Referral Detail",
      "description": "Default cards for the referral record page",
      "isActive": true,
      "createdDate": "2026-01-15T10:30:00Z",
      "lastModifiedDate": "2026-02-20T14:45:00Z",
      "developerName": "Standard_Referral_Detail"
    },
    {
      "layoutId": "a0X5g000000EFgH",
      "name": "Partner Referral Detail",
      "description": null,
      "isActive": false,
      "createdDate": "2026-03-01T08:00:00Z",
      "lastModifiedDate": "2026-03-01T08:00:00Z",
      "developerName": "Partner_Referral_Detail"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the records are retrieved successfully (`true`) or not (`false`).|Big, 68.0|68.0|
|`httpStatusCode`|Integer|HTTP status code that the API returns.|Big, 68.0|68.0|
|`totalRecords`|Integer|Number of records that are returned on this page.|Big, 68.0|68.0|
|`nextPageToken`|String|Opaque token that identifies the next page of results. Specify this value in the `pageToken` parameter of the next request to continue paging. The value is `null` when there are no more records.|Big, 68.0|68.0|
|`layouts`|[Referral Detail Card Layout Summary](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-layout-summary.md)[]|List of referral card layout summary records that match the request filters.|Big, 68.0|68.0|
