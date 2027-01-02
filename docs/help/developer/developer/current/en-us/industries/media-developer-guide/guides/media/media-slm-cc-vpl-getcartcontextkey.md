---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7928fe74ce1c207fd17c3a617f908851bc4cdfcc3f3b884e04cda549a7e8a014
title: VPL-GetCartContextKey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-getcartcontextkey.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-getcartcontextkey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 038ff56e3f815cde9ae4504d2cef07031d76effda7e32a3b7ac2f26ced05e8ac
products:
  - Media
---

# VPL-GetCartContextKey

This Omnistudio Data Mapper gets the latest cart context key for a user.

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
  "Id": "a0s4W00000fzj5GQAQ",
  "CartContextKey": "10d34ccfd487a6496c298ccd6235f57a"
}
```

## Called By

-   Workflow: Self care Omnichannel Cart


    -   LWC: vplS360SelfCareOverviewHeadCard.js


        -   Integration Procedure: VPL360_DeleteCartContextKey

-   Workflow: Self care Overview page


    -   LWC: vplS360SelfCareOverview.js


        -   Integration Procedure: VPL360_FetchCartContextKey


