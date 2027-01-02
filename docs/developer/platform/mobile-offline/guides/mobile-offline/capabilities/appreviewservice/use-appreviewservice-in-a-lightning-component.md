---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6abf2de7c62f800ba30a9c1c2ceb1d21ece8a0e308f4a694dd61ea482f0d974
title: Use the AppReviewService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/appreviewservice/use-appreviewservice-in-a-lightning-component.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-in-a-lightning-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c831bfb6f60dcca361524ddd1f5eb2aa3633b74fe94280873302983216cc254
products:
  - Mobile App
---

# Use the AppReviewService API

To develop a Lightning web component with app review features, use the AppReviewService API.

1.  Import AppReviewService into your component definition to make the AppReviewService API functions available to your code.
2.  Test to make sure AppReviewService is available before you call app feedback functions.
3.  Use the app review functions to ask users app review related questions.

## Import AppReviewService into a Component

In your component’s JavaScript file, import AppReviewService using the standard JavaScript `import` statement. Specifically, import the [`getAppReviewService()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice-factory.html) factory function from the `lightning/mobileCapabilities` module, like so:

```javascript
import { getAppReviewService } from "lightning/mobileCapabilities";
```

After it’s imported into your component, use the factory function to get an instance of AppReviewService. With your AppReviewService instance, use the utility functions and constants to verify availability. Use the app review related functions to perform app review operations.

## Test AppReviewService Availability

AppReviewService depends on physical device hardware and platform features. A component that uses AppReviewService renders without errors on a desktop computer or in a mobile browser, but app review functions fail. To avoid these errors, test if AppReviewService functionality is available before you use it.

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

## Request an App Review

It’s straightforward to create an app review feature using AppReviewService.

1.  Start a review request with `requestAppReview()`.
2.  Handle the results of the app review request.

For example:

```javascript
myAppReviewService
  .requestAppReview(null)
  .then(() => {
    // Do something with success response
    console.log("App review request complete successfully");
  })
  .catch((error) => {
    // Handle cancelation and scanning errors here
    console.error(error);
  });
```

See [`requestAppReview()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice-requestappreview.html) for more details about how to handle errors.

**See Also**

- [_Lightning Web Components Developer Guide:_ AppReviewService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice.html)
- [AppReviewService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-example.md)
