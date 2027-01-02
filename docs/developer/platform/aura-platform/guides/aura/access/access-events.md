---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8dce97ebb1f1cd719308effad791beb87cc46f71be74c3fa143cfdc8fdc2f36
title: Event Access Control
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/access/access-events.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/access-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a6dc2ab0549948ea09a079a0258fd0e1be2dfc0dd106ce1eefa873ddee80a7a
products:
  - Salesforce Platform
---

# Event Access Control

The `access` attribute on the `aura:event` tag controls whether the event can be used outside of the event’s namespace.

Possible values are listed below.

|Modifier|Description|
|--------|-----------|
|`public`|Available within your org only. This is the default access value.|
|`global`|Available in all orgs.|

