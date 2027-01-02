---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 276608c63079ff7836df645bffe8bde089ce9d80dca99548cb7cfe0fda68e3d9
title: Publisher
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceChatter/publisher/forceChatter-publisher.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceChatter-publisher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9cc54a7d3e75b735c972f8d83e32bd127d9030baed495bb0f802931deee9d58
products:
  - Salesforce Platform
---
# Publisher

**`forceChatter:publisher`**

Lets users create posts on records or groups and upload attachments from their desktops in Lightning Experience and communities and from their mobile devices in communities. Note that this component is not available to mobile devices in Lightning Experience.

**For Use In**

Lightning Experience, Experience Builder Sites


**Develop**


The `forceChatter:publisher` component is a standalone publisher component you can place on a record page. It works together with the `forceChatter:feed` component available in the Lightning App Builder to provide a complete Chatter experience. The advantage of having separate components for publisher and feed is the flexibility it gives you in arranging page components. The connection between publisher and feed is automatic and requires no additional coding.

The `forceChatter:publisher` component includes the `context` attribute, which determines what type of feed is shown. Use `RECORD` for a record feed, and `GLOBAL` for all other feed types.

```xml
<aura:component implements="flexipage:availableForAllPageTypes" description="Sample Component">
    <forceChatter:publisher context="GLOBAL" />
    <forceChatter:feed type="Company" />
</aura:component>
```

This component is supported for Lightning Experience and Experience Builder sites based on the Customer Service, Customer Account Portal, Partner Central, and Build Your Own templates.



**Specifications**



