---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3fafbb74f66b0b6575e656a68543342fe4d821ccb867307cb76d43c9d96d71d
title: VPL360_DeleteCartContextKey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-deletecartcontextkey.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-deletecartcontextkey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39b0b5980d80f0fb26b93e9fe3dd5a4ec2ff6cc421ee92cf9c2c2e9cc147766e
products:
  - Media
---

# VPL360_DeleteCartContextKey

This Integration Procedure is used in the self care portal to delete the cart context key after the checkout flow is completed.

## Sample Input


```nolang
{
    "AccountId": "0014W00002BuGOEQA3"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|

## Sample Output


```nolang
[
  {
    "errors": [],
    "success": true,
    "id": "a4V4x000000DInXEAW"
  }
]

```

## Called By

-   Flows:


    -   Self care: Omnichannel Cart

-   Components:


    -   LWC: vplS360SelfCareOverviewHeadCard.js


## Calls

-   Data Mapper: VPL-GetCartContextKey


