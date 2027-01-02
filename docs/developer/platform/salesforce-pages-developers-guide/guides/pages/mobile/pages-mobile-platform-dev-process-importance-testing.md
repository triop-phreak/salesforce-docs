---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d37e32492855a171f0977482b472fbb206bb20683d8c7d6a226ff478ebd9037
title: The Development Process and the Importance of Testing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/mobile/pages-mobile-platform-dev-process-importance-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-mobile-platform-dev-process-importance-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89cbdb7684211b7dc2c7ec88af565c48e2e0e5762ff1276315733a01eea59d30
products:
  - Salesforce Platform
---

# The Development Process and the Importance of Testing

It’s important to test your Visualforce pages before deploying them in production. Test your pages across different environments, devices, and users.

If you’re developing functionality that you need to support across a range of possibilities, your test plan should consider the need to test across:

-   Each different supported device.
-   Each different supported operating system.
-   Each different supported browser—including the Salesforce mobile app, which embeds its own.
-   Each different supported user interface context (Lightning Experience, Salesforce Classic, and the Salesforce mobile app).

Running the Salesforce mobile app in an emulator isn’t supported for normal use. We understand that device emulators are convenient. But they aren’t a substitute for full testing of your custom apps and pages on your organization’s supported mobile devices. During development, regularly test your app on every device and platform on which you intend to deploy.

