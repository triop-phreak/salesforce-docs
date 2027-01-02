---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d14d7587e0d7b23fa7c9ac959baa428f5b5e7c7d98a61dc654236e619d42a26
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/appreviewservice/reference-lightning-appreviewservice-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cdc2eb4dd34c67eba62f5b4746813a6ab439da5ddc5370b7bcb6570e1fa352d
products:
  - Salesforce Platform
---
# `isAvailable()`

Use this function to determine whether AppReviewService functionality is available.

## Syntax

```javascript
import { getAppReviewService } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_appreviewservice_compatibility.htm) and `false` otherwise.

## Usage

Use this function to disable or hide app review-related features on platforms where app review services aren’t supported. For example:

```javascript
handleBeginClick(event) {
  const myAppReviewService = getAppReviewService();
  if(myAppReviewService.isAvailable()) {
    // Perform app review related operations
  }
  else {
    // AppReviewService not available
    // Handle with message, error, beep, and so on
  }
}
```

**See Also**

- [AppReviewService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_appreviewservice_example.htm)
