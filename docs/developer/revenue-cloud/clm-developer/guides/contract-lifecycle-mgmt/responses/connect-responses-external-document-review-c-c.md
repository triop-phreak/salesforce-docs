---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24af8bba4db52061d0c82f779ecfb927ae010c52f5e1888075228d8a0372c210
title: External Document Review CC
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-external-document-review-c-c.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-external-document-review-c-c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b2d34e2ebd7bd4a1244542b0d022959fc94aef40b26c9553a99aa59c08331c5
products:
  - Salesforce Contracts
---

# External Document Review CC

Output representation for external document version review.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`content​VersionId`|String|Record ID of content version associated with an external document.|Small, 61.0|61.0|
|`contract​Document​VersionId`|String|Record ID of the contract document version.|Small, 61.0|61.0|
|`external​DocumentId`|String|Record ID of the external document.|Small, 61.0|61.0|
|`isReview​Completed​ByCurrentUser`|Boolean|Indicates whether the current user has completed the review for the document (`true`) or not (`false`).|Small, 61.0|61.0|
|`url`|String|URL of the external document.|Big, 61.0|61.0|

## Sample Response


```nolang
{
  "contentVersionId": "11RSB0000008rQX2AY",
  "externalDocumentId": "11nSB000001as69YAA",
  "contractDocumentVersionId": "a3k5g000000QyRSAA0",
  "url": "https://www.salesforce.com",
  "isReviewCompletedByCurrentUser": "true"
}
```

