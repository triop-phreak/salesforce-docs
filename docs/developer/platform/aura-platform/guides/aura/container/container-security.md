---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 649084cb7ab9a09f410af17de0f3dba67df7e7ecdacad2552b1dab04c74ac8b2
title: Lightning Container Component Security Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/container/container-security.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/container-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d6387d79d501987f0abb97a238af0affc8dcc6f00cef9b69cfee564debc4c92
products:
  - Salesforce Platform
---

# Lightning Container Component Security Requirements

Ensure that your Lightning container components meet security requirements.

## Namespace Validity

The Lightning container component’s security measures check the validity of its namespaces. Suppose that you develop a `<lightning:container>` component with the namespace “vendor1.” The static resource’s namespace must also be “vendor1.” If they don’t match, an error message appears.

```visualforce
<aura:component>
  <lightning:container
    src="{!$Resource.vendor1__resource + '/code_belonging_to_vendor1'}"
    onmessage="{!c.vendor1__handles}"/>
<aura:component>

```

## Static Resource Content Access

You can’t use raw `<iframe>` elements to access a Lightning container component. The `<lightning:container>` component enforces this requirement with the query parameter `_CONFIRMATIONTOKEN`, which generates a unique ID for each user session. The following code isn’t permitted, because the `<iframe>` src attribute doesn’t contain a `_CONFIRMATIONTOKEN` query parameter.

```visualforce
<aura:component>
  <iframe src="https://domain--vendor2.container.lightning.com/lcc/123456/vendor2__resource/index.html"/>
</aura:component>
```

Instead, use the `$Resource` global value provider to build the resource URL for the `<lightning:container>` component.

```visualforce
<aura:component>
  <lightning:container
    src="{!$Resource.vendor2__resource + '/index.html' }"/>
</aura:component>

```

## Distribution Requirements

To upload a package to AppExchange, you must supply all the Lightning container component’s original sources and dependencies. When you provide minified or transpiled code, you must also include the source files for that code and the source map (.js.map) files for the minified code.

