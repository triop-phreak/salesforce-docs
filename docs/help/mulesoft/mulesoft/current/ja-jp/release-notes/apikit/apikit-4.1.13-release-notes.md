---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c0448952add25682db56165b831c94987c5f81d391d437bce3987f25cccd7feb
title: APIkit Mule4-1.1.13 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.13-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.13-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ead297ce5595246390eee7e74b57f292eeab09406db99825342d562171dd203d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Mule4-1.1.13 Release Notes

**January 29, 2019**

## [](#whats-new)What’s New

There are no new features in this version. There are bug fixes and enhancements.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later
- Java Parser RAML 1.0 v1.0.20
- Java Parser RAML 0.8 v0.8.22
- API Console 4.2.0

## [](#fixed-in-the-release)Fixed in the Release

- Fixed internal tests that were not running on M4-1.1.x.
- Fixed error that prevented validation for "Method not allowed" when using the api in 1.1.x.
- Fixed issue where APIKIT was not resolving `%20` parameters in URI params.

## [](#enhancements)Enhancements

- Exported `disableValidations` to the apikit 1.1.x API for Mule 4

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)