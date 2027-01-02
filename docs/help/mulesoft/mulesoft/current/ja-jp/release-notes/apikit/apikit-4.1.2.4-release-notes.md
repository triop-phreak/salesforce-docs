---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c010b5a7bd358f6bfc4658fb3517fe98a870c13df9dae0af81f4e5b6dafe6a0e
title: APIkit Mule4-1.2.4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.2.4-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.2.4-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0177100ae72a69c9d2fe375d9721a35ee7e8531914f1119ef0b6893252057b8a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Mule4-1.2.4 Release Notes

**March 14, 2019**

## [](#whats-new)What’s New

This release focused on bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later
- Java Parser RAML 1.0 v1.0.29
- Java Parser RAML 0.8 v0.8.29
- API Console 4.2.1
- API Console 5

## [](#bug-fixes)Bug Fixes

- Fixed issue for RAML Parser implementations returning invalid references when building an API from URI.
- Fixed failing scaffolding process for APIs downloaded from Exchange when that API contained a folder, and inside such folder, any of the files contained an include referencing an exchange module without a `/` at the start.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)