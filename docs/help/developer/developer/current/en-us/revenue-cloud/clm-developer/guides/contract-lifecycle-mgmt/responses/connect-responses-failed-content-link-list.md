---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2787faf6c39cdce5dbd2595bf3b31d64e0174851c004e05145f30b25384affef
title: Failed Content Link List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-failed-content-link-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-failed-content-link-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18e8b69caa881d1e7fefc1dcd74e9ffdf8ddbb571cb99d13014cbe83c2e6550a
products:
  - Salesforce Contracts
---

# Failed Content Link List

Output representation of the content ID and error details for the failed requests.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`failedContent​LinkId`|String|ID of the content link associated with the failure.|Small, 62.0|62.0|
|`failureReason`|String|Reason for the API request's failure to fetch the content link.|Small, 62.0|62.0|

## JSON Sample


```nolang
{
  "failedContentLinkList": [
    {
      "failedContentLinkId": "0D56A000008yhgTABQ",
      "failureReason": "Access denied"
    }
  ]
}
```

