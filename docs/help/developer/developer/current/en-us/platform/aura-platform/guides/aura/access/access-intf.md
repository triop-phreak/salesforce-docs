---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 140b44114182fe63cacf5385f02516ad9fc2ebf8cf3b2db36fbd93b8602d2e09
title: Interface Access Control
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/access/access-intf.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/access-intf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa7e451246af5734ef58304fdc2c48cce266db29c81b06cd668760f8bf0932c5
products:
  - Salesforce Platform
---

# Interface Access Control

The `access` attribute on the `aura:interface` tag controls whether the interface can be used outside of the interface’s namespace.

Possible values are listed below.

|Modifier|Description|
|--------|-----------|
|`public`|Available within your org only. This is the default access value.|
|`global`|Available in all orgs.|

A component can implement an interface using the `implements` attribute on the `aura:component` tag.

