---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 87f7a7ba22201e4c7137abca3d339596b2297cdee776448fc9c511c18595a246
title: APIkit Module 1.4.2 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.4.2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.4.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a91a946cf3df3ff9b6883c17f14aabfdd2cc5066436b9bd2e7ae525bf3e6c675
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Module 1.4.2 for Mule 4 Release Notes

**February 1, 2021**

## [](#whats-new)What’s New

This release fixes bugs and updates dependencies.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.5 and later
- Anypoint Studio 7.2.0 and later

## [](#dependencies)Dependencies

- Anypoint API Console 6.2.6

## [](#fixed-issues)Fixed issues

- Fixed an issue where APIKit was not able to parse base URI when the HTTP Listener path contained URI Params.
- Fixed APIKit heap memory leak in cache.
- Fixed `ConcurrentModificationException` thrown by APIKIT when validating query parameters.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)