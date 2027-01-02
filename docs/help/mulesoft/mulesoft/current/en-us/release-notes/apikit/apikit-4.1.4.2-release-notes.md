---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c67e66af3e29b096ada67243791799eef64ce0ecd8570209f2ec00751d041fe7
title: APIkit Module 1.4.2 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.4.2-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.4.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: be57cae468c8fcd1976abc3e49c94d9e31f1f3d0458c6fc7c27c86a5c81dbfba
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Module 1.4.2 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**February 1, 2021**

## What’s New

This release fixes bugs and updates dependencies.

## Compatibility

- Mule Runtime 4.1.5 and later

- Anypoint Studio 7.2.0 and later

## Dependencies

- Anypoint API Console 6.2.6

## Fixed issues

- Fixed an issue where APIKit was not able to parse base URI when the HTTP Listener path contained
  URI Params.

- Fixed APIKit heap memory leak in cache.

- Fixed `ConcurrentModificationException` thrown by APIKIT when validating query parameters.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
