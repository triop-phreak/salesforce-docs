---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1d5e1c02555e12bec8682fdea1e9b3beebeaadb0aa72abe1b9a9d2858158e07c
title: APIkit Module 1.3.5 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.3.5-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.3.5-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 01a981ba4eb87b5c1d8edde7f24fa92461ee11e6eb0c3c5b448ac9f049b8656a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Module 1.3.5 for Mule 4 Release Notes

**August 21, 2019**

## [](#whats-new)What’s New

This release focused on bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later

## [](#bug-fixes)Bug Fixes

- Fixed issue where the encoded URI parameter returned `APIKIT:NOT_FOUND`.
- Fixed issue causing an `Illegal characater <:>` error in Windows.
- Fixed issue where handling form-data dropped everything after the first space in a filename.
- Fixed issue where, while validating a multipart payload, APIkit changed the boundary in the validated payload, even when no modification to any part was being done.
- Fixed issue where API console was not fully limiting the resources in its base path.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)