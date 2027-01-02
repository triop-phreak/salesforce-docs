---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f2d3e5ef82ac9c294fb1202fb28652198ae21ee4e92acc7e99f87d3a64d1ae8f
title: APIkit Module 1.2.5 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.2.5-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.2.5-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f291bbbe5ceeea55e7a9230a0b536436e45eb8c64ffa3c2a3c7d5feedcb1bef7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Module 1.2.5 for Mule 4 Release Notes

**August 21, 2019**

## [](#whats-new)What’s New

This release focuses on bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later

## [](#bug-fixes)Bug Fixes

- Fixed issue where a non closed `FileInputStream` threw an error when trying to delete a project with an API dependency.
- Fixed issue where flow names were being generated with extra content causing invalid name errors.
- Fixed `Invalid form parameter` exception caused when sending a Multipart request with Form-Data in RAML using APIKit.
- Fixed issue where the RAML Parser v2 implementation did not parse API that included the `exchange_module` folder.
- Fixed APIKit validation error after version 1.1.9.
- Fixed issue where APIKit returned 404 for URLs with `:`.
- Fixed issue where API console was not fully limiting the resources in its base path.

## [](#improvements)Improvements

- Updated APIKit Console

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)