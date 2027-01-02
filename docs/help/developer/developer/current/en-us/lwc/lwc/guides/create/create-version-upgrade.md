---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6815e1ce8a3743b09115a8ce2bc234ba247e342c3afadc74b9211031357c35d2
title: Upgrade a Component's API Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-version-upgrade.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-version-upgrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef963ebadd119077d3403df983d3a7044de13106e0f977bcbfb02da4b39d021b
products:
  - Salesforce Platform
---
# Upgrade a Component's API Version

To apply bug fixes and enable new features that are available in a later API version, upgrade your component's API version.

**note:** A warning in an API version can become an error in the next API version. We recommend that you test each version and upgrade one version at a time.

To upgrade your component API version:

1. [Publish your component](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-sfdx-scratch-org.md). Fix any warnings in the SFDX console.
2. Run your component in a sandbox. Fix any warnings in the browser DevTools console.
3. Increment the [`apiVersion` in the `*.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) for your component to the next version.
4. Publish your component again and verify that you no longer see any warnings.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
</LightningComponentBundle>
```

For example, if you specify an [`apiVersion` value](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) of 58.0, your component continues to behave as it did in API version 58.0 (Summer '23). Your component doesn't include the bug fixes and enhancements that are introduced in version 59.0 and later.

**note:** Regardless of `apiVersion`, custom components always use the latest version of Lightning Data Service and Lightning base components.
