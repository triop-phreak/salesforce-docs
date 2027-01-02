---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ff1f09cdad234757144a417cfc21f4db1121d125fa1f70bc39217cc63f47ee5
title: LWC Offline Test Harness (Retired)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 618c1a925a86531b85d7c0a51d6be95bba3bf7717dfef4db9ed889e3f5d4a030
products:
  - Mobile App
---

# LWC Offline Test Harness (Retired)

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

The LWC Offline Test Harness (Test Harness, for short) is a lightweight testing, debugging, and inspection app. It enables developers to debug Lightning web components for use in their LWC Offline-based mobile apps. Use Test Harness to execute Quick Actions on selected SObjects from your Salesforce org, debug component JavaScript, and inspect drafts and draft queue behavior.

Test Harness provides error, warning, and info logs for your LWCs as it loads, runs, and interacts with Salesforce. View logging details for your data sync via the drafts queue, inspect Lightning logs from Debug Console, and attach Chrome and Safari debuggers to view the JavaScript console of the webview your LWCs run in.

Test Harness helps you confirm that your LWCs work as expected in LWC Offline-based environments and are ready for integration testing within an offline-enabled Salesforce mobile app.

## Features

- Uses the latest version of LWC Offline, with all mobile capabilities, including those in developer preview.
- Quick and convenient app flow, centered around launching LWC quick actions with a selected SObject.
- Visible draft queue, for viewing the status of pending data modification operations.
- Debug Console embedded into the app, for both a broad view of ongoing tasks and granular inspection of log messages.
- Immediate, on-demand app reloads for quickly re-bootstrapping and re-running your latest LWC code changes.
- Attach browser debuggers to view more developer-specific errors and warnings from the LWC webview.

- **[Test Harness Overview](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-ux-overview.md)**


    Learn the major features and where to find them in the Test Harness app.

- **[Use the Test Harness App](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-usage.md)**


    Learn how to use the Test Harness to perform common testing and debugging actions.

- **[Debug Lightning Web Components](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-debug.md)**


    The best way to develop and debug your Lightning web components is the same way you develop and debug *anything* built with HTML, CSS, and JavaScript: with the built-in debugging tools in your web browser.
