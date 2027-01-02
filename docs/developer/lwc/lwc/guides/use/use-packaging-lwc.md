---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8331a46c764e81b769e3650084c94c556e8ff14c47a3693741f1d70806dce248
title: Use Components From a Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-packaging-lwc.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-packaging-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70753d98848a4a569572e833585f391c94f94d6608eec3db7196ba762b793d00
products:
  - Salesforce Platform
---
# Use Components From a Managed Package

Managed packages can provide helpful functionality for your org. Some managed packages include managed Lightning web components. After installing a managed package via AppExchange, you can reference a managed Lightning web component (LWC) that's included in a managed package by using it in your custom component.

**important:** Authors of managed packages must test with both [Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-intro.html) and [Lightning Web Security (LWC)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html) to make sure their components work in both environments. To ensure that the managed package works in orgs where LWS isn't enabled, don't rely on [LWS-only features](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/get-started-compare-lws-locker.html#summary-of-lws-only-features). We recommend installing and testing the managed package in a sandbox first before installing it in your production orgs.

## Use a Managed LWC in a Custom Component

A Lightning web component in a managed package has a different namespace than your own. We recommend that you refer to the documentation on the managed package.

When you use an LWC from a managed package in your custom component, use kebab case (dash-separated). Similarly, the global attributes you use in the LWC HTML template must use kebab case.

For example, if the managed package contains an LWC in the `lwc_partner` namespace and the managed component name is `account-verification`, you can reference the component like this.

```html
<!-- myComponent.html -->
<template>
  <lwc_partner-account-verification attribute-name="value"> </lwc_partner-account-verification>
</template>
```

## Use a Managed LWC in a Salesforce Target

A managed LWC can be used in different LWC targets, which you can verify with the corresponding managed package documentation. For example, if you use the managed LWC in your custom LWC, you can surface the managed LWC in various targets by updating the `<targets>` configuration tag.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>58.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__RecordPage</target>
    <target>lightning__AppPage</target>
    <target>lightning__HomePage</target>
  </targets>
</LightningComponentBundle>
```

**See Also**

- [ISVforce Guide](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
