---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fb40f51ee7eaa9a28861d52ceb5b1b62e914ba6d0276b24494a9019a82d4ecb
title: Application Access Control
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/access/access-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/access-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd9cb142aad876a4fc85e33d36b9ddb3740c9b725516ffad1c6cb0583cef2222
products:
  - Salesforce Platform
---

# Application Access Control

The `access` attribute on the `aura:application` tag controls whether the app can be used outside of the app’s namespace.

Possible values are listed below.

|Modifier|Description|
|--------|-----------|
|`public`|Available within your org only. This is the default access value.|
|`global`|Available in all orgs.|

