---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d379c3ef640f09c4327361eeeee158bd165135df84416b0908b4ab68a4065611
title: Build Embedded Apps in the Framework You Prefer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/multi-framework/microfrontend/guides/framework-support.md
canonical_url: https://developer.salesforce.com/docs/platform/microfrontend/guide/framework-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b99c60367d0bdcc5a8cf2aa2762c3b0a0777a7ff3fc7959dd24534c0ed16784
products:
  - Salesforce Platform
---
# Build Embedded Apps in the Framework You Prefer

UI Embedding works with externally hosted apps regardless of the front-end framework they're built in. You can reuse an app you already have instead of rebuilding it in a Salesforce-specific framework.

## Framework Compatibility

Because Salesforce embeds your app as an externally hosted app in a sandboxed iframe, it interacts with your app through the standards-based embedding protocol rather than through framework-specific code. Any standards-based web app works.

Externally hosted embedding has been validated with React, Angular, and Vue apps. Automated test coverage is React-based.

**note:** Framework compatibility applies to externally hosted apps. Internally hosted UI Bundles have their own framework support details.

## How to Use It

Point the `src` attribute of `lightning-ui-embedding` at your hosted app, regardless of the framework your app uses. To build and embed the wrapper component, see [Get Started with UI Embedding](https://developer.salesforce.com/docs/platform/microfrontend/guide/get-started.md).

## See Also

- [Get Started with UI Embedding](https://developer.salesforce.com/docs/platform/microfrontend/guide/get-started.md)
- [Embed an Internally Hosted App as a UI Bundle](https://developer.salesforce.com/docs/platform/microfrontend/guide/internal-ui-bundles.md)
