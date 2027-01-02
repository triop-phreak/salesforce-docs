---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2133481b9dd348ee0e797a5805ade8ad733502dd3c4ea2847cae95801f3e6421
title: APIkit Mule4-1.2.4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.2.4-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.2.4-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 50c2728851fed7fba25e5ae81c0909c8247e5ca7aac1ed0f2cdefc9be45bd5fc
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Mule4-1.2.4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**March 14, 2019**

## What’s New

This release focused on bug fixes.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

- Java Parser RAML 1.0 v1.0.29

- Java Parser RAML 0.8 v0.8.29

- API Console 4.2.1

- API Console 5

## Bug Fixes

- Fixed issue for RAML Parser implementations returning invalid references when building an API from
  URI.

- Fixed failing scaffolding process for APIs downloaded from Exchange when that API contained a
  folder, and inside such folder, any of the files contained an include referencing an exchange
  module without a `/` at the start.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
