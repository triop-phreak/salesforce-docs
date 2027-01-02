---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 217f3cdf284c8bcc24456f630cd82ae270c5cf4da69ef0aa77ba09ff2121c6ed
title: VPL360_FetchCartContextKey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-fetchcartcontextkey.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-fetchcartcontextkey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c58875bf575904bf4db227d6aa6b98a5a2c7e9e3defb82a536c781e4e4db3d7d
products:
  - Media
---

# VPL360_FetchCartContextKey

This Integration Procedure fetches the Abandoned cart context key previously created while shopping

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
{
  "rootAssetIds": "02rjdjj792kdh1892",
  "Id": "a4V4x000000DInXEAW",
  "CartContextKey": "c2bhdoj38393jskll24k"
}

```

## Called By

-   Flows:


    -   Self care: Overview page component

-   Components:


    -   LWC: VplS360SelfCareOverview.js


## Calls

-   Data Mapper: VPL-GetCartContextKey


