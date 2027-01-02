---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e5e14de3d0148acd05a6aa1980b8e849b295716058fe4b7019a542a9496e079
title: Request an App Review on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/appreviewservice/use-appreviewservice.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb3057dcd578bc8332c590920653abbf5519c2d7ad23bb250f7124a3310f86c9
products:
  - Mobile App
---

# Request an App Review on a Mobile Device

A Lightning web component can use a mobile device to prompt users to rate and submit a review of your app to the app stores (Apple and Google). Their feedback can help improve your app experience, encourage downloads, and improve your app’s discoverability.

AppReviewService requires access to platform-specific APIs that are available only within compatible Salesforce mobile apps.

**important:** AppReviewService does not and cannot function when running in a web browser, whether on a desktop or mobile device.

- **[AppReviewService User Experience](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-intro.md)**


    Your component can deliver any user experience you desire.

- **[Use the AppReviewService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-in-a-lightning-component.md)**


    To develop a Lightning web component with app review features, use the AppReviewService API.

- **[AppReviewService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-example.md)**


    Here’s a minimal but complete example of a Lightning web component that uses AppReviewService to request an app review.

- **[Compatibility and Requirements](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-compatibility.md)**


    AppReviewService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when AppReviewService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

- **[Considerations and Limitations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-considerations.md)**


    Consider these guidelines and limitations when developing features that use the AppReviewService API.

**See Also**

- [_Lightning Web Components Developer Guide:_ AppReviewService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-appreviewservice.html)
