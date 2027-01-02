---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4f01bcc3f34aa1e5b6d3ba482af5628215e93ad96d39325508c941ffa174b51
title: requestAppReview()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/appreviewservice/reference-lightning-appreviewservice-requestappreview.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice-requestappreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cc9ea4a42fcbd838029f3764c12421cd2fd3ce72dfbd0ef4dc2336ee1545b5c
products:
  - Salesforce Platform
---
# `requestAppReview()`

Requests an app review.

## Syntax

```javascript
import { getAppReviewService } from 'lightning/mobileCapabilities';
requestAppReview(options: AppReviewServiceOptions|null): Promise<Object>
```

## Parameters

- `options`— An [`AppReviewServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice-data-types.md) object to configure the AppReviewService request.

## Returns

A resolved promise returns no object.

A rejected promise returns a `AppReviewServiceFailure` object containing details about the error.

## Usage

This function requests an app review.

```javascript
myAppReviewService
  .requestAppReview(null)
  .then(() => {
    console.log("App review request complete successfully");
  })
  .catch((error) => {
    console.error(error);
  });
```

**See Also**

- [AppReviewService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_appreviewservice_example.htm)
- [AppReviewService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice-data-types.md)
