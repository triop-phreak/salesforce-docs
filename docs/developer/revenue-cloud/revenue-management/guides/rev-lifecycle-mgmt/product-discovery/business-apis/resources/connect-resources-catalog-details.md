---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a90d7dc99ea3bf470cef58d73af016565ab60e30cb03e22fc282d9d35742b5a
title: Catalog Details (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/resources/connect-resources-catalog-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-catalog-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93f37057fe4a98b36ec5347c5434299a475f6eba7623729060f53ee74f2df09f
products:
  - Revenue Cloud
---

# Catalog Details (POST)

Get catalog details for a specified catalog ID. This API is a composite API for Product Discovery.

## Resource


```nolang
/connect/cpq/catalogs/{catalogId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/catalogs/{0ZSxx000000009hGAA}
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b",
  "userContext": {
     "accountId": "001xx0000000001AAA",
     "contactId": "003xx00000000D7AAI"
  }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique identifier value that’s attached to the requests and messages, and accepts references to a particular transaction or event chain.|Optional|60.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-user-context-input.md)|User context details. For example, account ID or contact ID.|Optional|60.0|

## Response Body for POST

[CPQ Base Details](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-cpq-base-details-output.md)

