---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aacbbbab95c3d83a059f08aba2ca7f04da8f80aedb202268f4144288de32fc9d
title: VPL-GetStoryAccountId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-getstoryaccountid.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-getstoryaccountid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f38457ecc292259e16fc54a8636f660026e53e5bb1ddec4e2af8ed4425782620
products:
  - Media
---

# VPL-GetStoryAccountId

This Omnistudio Data Mapper is used in the agent console to fetch the account ID for a user based on the context ID of the customer story.

## Sample Input


```nolang
{
    "Id": "a1S4W000006A2DPUA0"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|Id|Required|

## Sample Output


```nolang
{
  "AccountId": "0014W00002BvqD1QAJ"
}
```

## Called By

-   Workflow: Agent console Customer Story


    -   Integration Procedure: vpls360csr_GetUserStory


