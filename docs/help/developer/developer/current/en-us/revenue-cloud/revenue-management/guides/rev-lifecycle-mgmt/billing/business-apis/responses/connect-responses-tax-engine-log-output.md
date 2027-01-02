---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f658822f6dbc2048770f35a2f0459bf3c3ca71e002981e4fde3012ab06d7066
title: Tax Engine Log
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-tax-engine-log-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-engine-log-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8046b8bc1c546ee1f9ae309220242a668a60572b28cc008945b9cdb2af3f4474
products:
  - Revenue Cloud
---

# Tax Engine Log

Output representation of the logs that the tax engine generates.

## JSON Example


```nolang
{
  "taxEngineLogs": [
    {
      "createdDate": "2022-03-09T10:55:38.000Z",
      "id": "3l1xx00000000PpAAI",
      "resultCode": "Success"
    }
  ]
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`createdDate`|String|Date when the tax engine creates the log.|Big, 62.0|62.0|
|`id`|String|ID of the tax engine log record.|Big, 62.0|62.0|
|`resultCode`|String|Result code associated with the created log.|Big, 62.0|62.0|

