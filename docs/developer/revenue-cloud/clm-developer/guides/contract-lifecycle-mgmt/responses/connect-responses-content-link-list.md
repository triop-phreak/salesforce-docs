---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9bef5965b2cdb287cbcad747c7c3469c14d77cf71c51545c39a7d6bb8e1431c
title: Content Link List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-content-link-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-content-link-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22946eae68f06aabd8e5733e94edbcdc0e8e860c363a9668eb14177b6bec05de
products:
  - Salesforce Contracts
---

# Content Link List

Output representation of the content data for the specified reference IDs.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentLink​DataList`|[Content Link Detail[]](connect-responses-content-link-detail.md)|List of content links.|Small, 62.0|62.0|
|`failedContent​LinkList`|[Failed Content Link List[]](connect-responses-failed-content-link-list.md)|List of failed content links.|Small, 62.0|62.0|
|`reference​ObjectId`|String|ID of the reference object.|Small, 62.0|62.0|

## JSON Sample


```nolang
{
  "contentLinkDataList": [
    {
      "contentLinkId": "0D56A000008yhfSAAQ",
      "content": "Content data here"
    }
  ],
  "failedContentLinkList": [
    {
      "failedContentLinkId": "0D56A000008yhgTABQ",
      "failureReason": "Access denied"
    }
  ],
  "referenceObjectId": "a0X4W00000X8jklUAB"
}
```

