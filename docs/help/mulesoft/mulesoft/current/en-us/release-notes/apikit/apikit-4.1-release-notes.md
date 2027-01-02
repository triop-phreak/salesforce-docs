---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40eb42709e4e50bce4df308917e4e2a79434272d6d4c263cbd211c3a49994ea5
title: APIkit Mule4-1.1.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 529cb8489589795cbabafc8aa42d115cbc87f0ef1daac2d71b8d793453faa9f4
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Mule4-1.1.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**January 19, 2018**

## What’s New

APIkit for SOAP

## Compatibility

- Mule Runtime 4.1.0

- Anypoint Studio 7.1.0

- Java Parser RAML 1.0 v1.0.17

- Java Parser RAML 0.8 v0.8.21

- API Console 4.2.0

## Fixed in the Release

- APIkit config does not resolve RAMLs defined as a URL. (APIKIT-1091)

- Field localAddress added to APIkit metadata. (APIKIT-1107)

- Resolve {version} at resource level. (APIKIT-754)

- Implement a custom ResourceLoader to manage Exchange Modules. (APIKIT-1099)

- If query param starts with asterisk, surround it with quotes when validating. (APIKIT-1013)

- API Console does not work with XML schema. (APIKIT-1131)

- Performance overhead using APIkit router. (APIKIT-1146)

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
