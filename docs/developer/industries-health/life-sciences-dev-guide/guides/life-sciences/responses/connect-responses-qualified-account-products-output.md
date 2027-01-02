---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62c9a20819b78ef66351e08493031c94318d9700278710aa606a5eaba3a6a0f6
title: Qualified Account Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-qualified-account-products-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-qualified-account-products-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d48355b273dbb2bd19cd08fb70a0a6b059db7a427ce295f9299efb41ed31663f
products:
  - Life Sciences
---

# Qualified Account Products

An account and the products that qualify for that account in the territory.

## JSON example


```nolang
{
  "accountId": "001xx000003GZ9bAAG",
  "productIds": [
    "1Kexx0000004C92CAE",
    "1Kexx0000004CAeCAM"
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|The ID of the account.|Small, 64.0|64.0|
|`productIds`|String[]|The IDs of the products that qualify for the territory and aren't restricted for the account.|Small, 64.0|64.0|
