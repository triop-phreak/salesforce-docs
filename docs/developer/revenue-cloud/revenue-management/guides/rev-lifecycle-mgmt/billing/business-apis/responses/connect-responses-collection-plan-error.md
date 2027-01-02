---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 980320a7dd944c8c670f87ade954a6cfd3d560c4cbc09afe933857308a5c79da
title: Collection Plan Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-collection-plan-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-collection-plan-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5472542163adf9c1c0b21ac7b1a1d24ea50827ad81cdcc9d9601c6e8bfb2ada
products:
  - Revenue Cloud
---

# Collection Plan Error

Output representation of an error that occurred while creating a collection plan.

## JSON Example


```nolang
{
  "errorCode": "MISSING_REQUIRED_FIELD",
  "message": "Account Id is required to create a Collection Plan when UsageType is Billing.",
  "fields": [
    "accountId"
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Machine-readable code that identifies the error, such as `MISSING_REQUIRED_FIELD`.|Big, 68.0|68.0|
|`fields`|String[]|Names of the fields related to the error.|Big, 68.0|68.0|
|`message`|String|Human-readable description of the error.|Big, 68.0|68.0|

