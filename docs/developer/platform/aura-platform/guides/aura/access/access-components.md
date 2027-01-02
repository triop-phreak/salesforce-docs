---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8617b67c6001b18e681a6db23e12da1e4d28be7691997d3715de9be90004cdd0
title: Component Access Control
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/access/access-components.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/access-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71a25f26ab6ec9bd6727458676c0c6fc4db2e18cc345627b1742a6faf3107570
products:
  - Salesforce Platform
---

# Component Access Control

The `access` attribute on the `aura:component` tag controls whether the component can be used outside of the component’s namespace.

Possible values are listed below.

|Modifier|Description|
|--------|-----------|
|`public`|Available within your org only. This is the default access value.|
|`global`|Available in all orgs.|

**note:** Components aren’t directly addressable via a URL. To check your component output, embed your component in a `.app` resource.

