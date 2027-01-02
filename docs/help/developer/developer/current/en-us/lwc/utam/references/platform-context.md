---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49a23cf48e0f9ce41b3c21d011b4a8c18bfe0b499873cd23c6210366a398ac91
title: Platform Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/utam/references/platform-context.md
canonical_url: https://developer.salesforce.com/docs/platform/utam/references/utam-grammar/platform-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c0abf325ec8a2b4cf8c335e89f54cc72f878211db8041cbf6ba41483a6ddc40
products:
  - Salesforce Platform
---
# Platform Context

In a hybrid mobile application, some pages are WebView and some pages are native. WebView allows you to display web content inside a native app. A WebView page leverages the device's browser engine to render HTML and process JavaScript locally. A native page is built with a platform SDK such as iOS or Android, using tools and languages for the specific platform.

Appium is an open-source tool for automating native, mobile web, and hybrid applications. Appium allows you to write tests against multiple platforms, such as iOS and Android, using the same API. For a hybrid mobile application test using Appium, the driver needs to enter the appropriate Appium context: WebView context for a WebView page or native context for a native page. For more details, see [appium.io: Appium Context](https://appium.io/docs/en/2.0/guides/context/).

The `platform` field at the root of a page object defines the page context type. The value can be:

- `web` for a WebView page. This is the default value.

- `native` for a native page on iOS or Android platforms.

The UTAM framework uses the `platform` property to set WebView or native context at the page object bootstrap stage. Then, a test can interact appropriately with elements on the page.

Here's the JSON for a WebView page object (`platform` defaults to `web`):

```json
{
  "selector": {
    "css": "div#main"
  },
  "elements": []
}
```

Here's the JSON for a native page object on Android:

```json
{
  "platform": "native",
  "selector": {
    // native selector here
  },
  "elements": []
}
```
