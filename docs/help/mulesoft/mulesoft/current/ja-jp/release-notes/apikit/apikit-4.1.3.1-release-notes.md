---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ed46f3d2ffb507cf534e6c2843fe8f6846565e76e1d6e9b396f86d384c5db62c
title: APIkit Module 1.3.1 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.3.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.3.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3d886076cad7c71ee131702708f9a90a3979f102b647d745467fb7fb80e33e33
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Module 1.3.1 for Mule 4 Release Notes

**May 24, 2019**

## [](#whats-new)What’s New

This release focused on bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later

## [](#bug-fixes)Bug Fixes

- Fixed issue causing `Invalid URI` message when using absolute `includes` from files in subfolders.
- Fixed issue when flow names were generated with charset content.
- Fixed issue when schemas (JSON or XML) referenced from other schemas in a RAML file were not being considered.
- Fixed `apikit.exception.NotAcceptableException` when using charset in OAS response types.
- Fixed issue when APIKit returned 404 for URL with colons (`:`).
- Fixed issue where APIKit did not send an error response when a request leads to an exception.

## [](#improvements)Improvements

- Support JSON and XML files as form parameters

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)