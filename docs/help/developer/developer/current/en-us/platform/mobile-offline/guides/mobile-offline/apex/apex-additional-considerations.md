---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64356f98fdb32baf05d2f49ded1f738588eea8a863c64572e5cc05e4e0fb227d
title: Additional Considerations for Apex in an Offline-Enabled Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-additional-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-additional-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc13b3ce077074f2e0f3f0d54aebf6ef66c6fb4db9769aea3cf70118f4ebdfc0
products:
  - Mobile App
---

# Additional Considerations for Apex in an Offline-Enabled Mobile App

The following differences in behavior compared to Apex run from a browser-based connection apply to Apex when used in Lightning web components in an offline-enabled mobile app.

If a quick action uses a wired Apex method, and that quick action is primed at app startup, then the Apex results data can be primed as well, and available offline. The LWC must be statically analyzable for priming to take place. Specifically, input parameters for the wire adapter must be analyzable. For example, if the input parameters are derived from page reference attributes, or from the output of another LDS wire that is also analyzable. See [Validate Lightning Web Components for Offline Use](https://developer.salesforce.com/docs/platform/mobile-offline/dx/dx-validate-lwc-offline.md) for additional details about static analysis. Note that the Apex method will be invoked during priming, possibly many times, to prime results for all possible adapter input parameters.

Apex continuations are supported. However, because continuations tend to be longer running requests, we recommend providing feedback to the user while a continuation is active. Otherwise, they might go offline before a continuation completes, which results in an error.
