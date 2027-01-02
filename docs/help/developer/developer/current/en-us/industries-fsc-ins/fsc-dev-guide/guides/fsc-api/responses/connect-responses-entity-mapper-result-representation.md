---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b4f0e48a6d85fd127361ced4a3a0225012efef4ff178410d35ef9d0017bc85d
title: Mapper Result Representation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-entity-mapper-result-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-entity-mapper-result-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f64216d0a7f3005a27927350aa44dc4da0cdcdd01f8cbb9cd49c9145b50f1e7f
products:
  - Financial Services
---

# Mapper Result Representation

Represents the result representation of the POST method.

## JSON Example


```nolang
{
  "result": {
    "assetsAndLiabilities": [
      "a03B000000735LwIAI",
      "a03B000000735LxIAI",
      "a03B000000735LyIAI"
    ],
    "customerProperties": [
      "0b8B0000000GnjdIAC"
    ],
    "errors": [],
    "financialAccounts": [
      "a0EB000000227WtMAI",
      "a0EB000000227WuMAI",
      "a0EB000000227WvMAI"
    ],
    "personAccounts": [
      "001B000001K8Zx5IAF"
    ],
    "status": "SUCCESS"
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|Success or failure message.|Small, 49.0|49.0|
|`result`|[Mapper Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-entity-mapper-result.md)|Mapper result.|Small, 49.0|49.0|

