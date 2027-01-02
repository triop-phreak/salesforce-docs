---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7e7aefb55f4b6fc745abf27eebcde5c28e82e57e46ded5f3553107759431d35d
title: APIkit Module 1.3.5 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.3.5-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.3.5-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 984e131883d316d088bb721e243e654bf338310a2ef9099aad8d5ddf826fe69c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Module 1.3.5 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**August 21, 2019**

## What’s New

This release focused on bug fixes.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

## Bug Fixes

- Fixed issue where the encoded URI parameter returned `APIKIT:NOT_FOUND`.

- Fixed issue causing an `Illegal characater <:>` error in Windows.

- Fixed issue where handling form-data dropped everything after the first space in a filename.

- Fixed issue where, while validating a multipart payload, APIkit changed the boundary in the
  validated payload, even when no modification to any part was being done.

- Fixed issue where API console was not fully limiting the resources in its base path.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
