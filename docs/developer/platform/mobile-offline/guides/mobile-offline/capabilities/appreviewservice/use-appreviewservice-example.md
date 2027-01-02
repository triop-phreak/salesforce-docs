---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 884d57d291638e4c7576e7f9d51034ce11a93126049866b475acd441cf254a50
title: AppReviewService Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/appreviewservice/use-appreviewservice-example.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86a73394d802460f5a2ac0164917a53d86ecd8f359ed7ffd887a692c90495a64
products:
  - Mobile App
---

# AppReviewService Example

Here’s a minimal but complete example of a Lightning web component that uses AppReviewService to request an app review.

The component’s HTML template contains a button to request an app review.

```html
<!-- appReviewFeedbackServiceExample.html -->
<template>
  <lightning-card title="App Review Feedback" icon-name="custom:custom14">
    <div class="slds-var-m-around_medium">
      <div>Hello, {name}!</div>
      <div class="slds-var-m-top_x-small">
        <lightning-button
          label="Request App Review"
          value="Action"
          onclick="{handleBeginClick}"
        ></lightning-button>
      </div>
    </div>
  </lightning-card>
</template>
```

Each phase of the app review request writes a console message.

```javascript
// appReviewServiceExample.js
import { LightningElement, wire } from "lwc";
import { getAppReviewService } from "lightning/mobileCapabilities";
import { getRecord, getFieldValue } from "lightning/uiRecordApi";
import Id from "@salesforce/user/Id";
import NAME_FIELD from "@salesforce/schema/User.Name";
const fields = [NAME_FIELD];
const userName = getFieldValue(this.user.data, NAME_FIELD);

export default class AppReviewFeedbackService extends LightningElement {
  userId = Id;
  user;

  @wire(getRecord, { recordId: "$userId", fields })
  user;

  get name() {
    return userName || "Guest User";
  }

  handleBeginClick(event) {
    const myAppReviewService = getAppReviewService();
    if (myAppReviewService.isAvailable()) {
      myAppReviewService
        .requestAppReview(null)
        .then(() => {
          // Do something with success response
          console.log("App review request complete successfully");
        })
        .catch((error) => {
          // Handle cancellation and scanning errors here
          console.error(error);
        });
    } else {
      // Handle with message, error, beep, and so on
      console.error("App Review service not available");
    }
  }
}
```

**See Also**

- [Use the AppReviewService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-in-a-lightning-component.md)
