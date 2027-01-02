---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 223b20cbd39d51ce1e6458130b5fff5973321025c51d585df311101c9cb7a26a
title: Access Health Data on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/healthservice/use-healthservice.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d315700c35ece4c4f7f626e6ebd29592316399b418b775b8d5483829214d700
products:
  - Mobile App
---

# Access Health Data on a Mobile Device

A Lightning web component can use a mobile device’s health store to read and write a user’s body-weight records. Your component can read weight history to display it in a Salesforce record, or write a new weight measurement back to the device’s health store.

Health data is stored locally on the mobile device, and HealthService doesn’t require a network connection. However, HealthService requires access to platform-specific APIs that are available only within compatible Salesforce mobile apps. On iOS, HealthService reads and writes data through Apple HealthKit. On Android, HealthService uses Android Health Connect.

**important:** HealthService does not and cannot function when running in a web browser, whether on a desktop or mobile device.

- **[HealthService User Experience](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-intro.md)**


    Your component can deliver any user experience you want, but there’s a common flow for any component that reads or writes health data.

- **[Use the HealthService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-in-a-lightning-component.md)**


    To develop a Lightning web component with health data features, use the HealthService API to read and write body-weight records on the device.

- **[HealthService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-example.md)**


    Here’s a minimal but complete example of a Lightning web component that uses HealthService to write a weight record to the device and read the weight history back again.

- **[Compatibility and Requirements](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-compatibility.md)**


    HealthService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when HealthService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

- **[Considerations and Limitations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-considerations.md)**


    Keep these guidelines and limitations in mind when developing features that use the HealthService API.

**See Also**

- [_Lightning Web Components Developer Guide:_ HealthService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice.html)
