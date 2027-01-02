---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 698e08e5b294895eb2fa0bb168ea1e15808bebf96e7e5bd5f79f8278a9939033
title: Import Promotions Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/requests/connect-requests-ingest-promotion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-requests-ingest-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dad9a1a68f899b7455c5e67bf1e3686adbe7d21de7715b0470edc906e2fc678
products:
  - Consumer Goods
---

# Import Promotions Input

Input representation of the promotion import object.

## JSON Example


```nolang
POST promotions/ingest
 
{
    "workflow" : "Create",
    "importId" : "12345678-1234-1234-1234-123456789012",
    "salesOrg" : "0001",
    "promotions" : [{
        // Promotion Input JSON
    }]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`importId`|Integer|Import ID of the process. If not passed, a new import transaction will be created.|Optional|55|
|`workflow`|Integer|Name of the promotion business object API workflow to be executed.|Required|55|
|`salesOrg`|SalesOrgName|Name of the sales organization.|Optional|55|
|`promotions`|List\<Object>|List of promotion payloads.|Required|55|

