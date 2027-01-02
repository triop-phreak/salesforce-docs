---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9acd265bb2ef6a54101dfae9e7d5bea40e3086d9b89247872cd1f16b7fc6b9f5
title: Install the Tableau Next Embedding SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/guides/sdk-integration-install-sdk.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-integration-install-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c762cf3a3dc24a7dcdec41f83570addd2f513edc5c000051f8f1fee22e9ec1c5
products:
  - Tableau Next
---
# Install the Tableau Next Embedding SDK

The Analytics Embedding SDK is available at [https://npmjs.com/package/@salesforce/analytics-embedding-sdk](https://npmjs.com/package/@salesforce/analytics-embedding-sdk)

**important:** Starting in July '26, you must use v2.0. The back-end Lightning Out support has upgraded and v1.0 and v1.1 are no longer supported.

To use the embedding SDK as a node package, run:

```bash
npm install @salesforce/analytics-embedding-sdk --save
```

Select the latest version of the SDK from the repository.

## Add the SDK Script to Your App

After you install the SDK, make sure that the downloaded SDK package is accessible to your web app.

Add the `<script>` tag to your web app.

### Example: ES6 module version

```html
<script type="module">
  import { initializeAnalyticsSdk } from "@salesforce/analytics-embedding-sdk";
</script>
```

### Example: Non-module version

```html
<script type="module" src="@salesforce/analytics-embedding-sdk"></script>
```

---

[Next - Add the Tableau Next Web Component to Your Web App](https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-integration-initialize-embed.md)
