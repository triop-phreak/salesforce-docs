---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b58b20e3eec281bf64fbdbcbe3e0379423ff4a3f6eb674b113344149d129cf7
title: APIkit 1.3.0 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.3.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.3.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6cdec6ab0190fe201da93839bc6872170c9a34c2dff3b6b2b5f22aa2c7372a4f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit 1.3.0 for Mule 4 Release Notes

**November 28, 2019**

## [](#whats-new)What’s New

This release focused on bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later

## [](#bug-fixes)Bug Fixes

- Fixed an issue that is was not validating a RAML specified date time format
- Now a summary is displayed when opening console
- Updated APIKit Console to latest version
- Fixed an issue that does not allow type names that contain dots
- Fixed an issue of the API console that doesn’t work if RAML doesn’t have BaseUri parameter

## [](#improvements)Improvements

- The Scaffolding result is now enriched with errors during the processs.
- AMF console updated to lastest version
- Java 11 support on APIKit
- now when Scaffolding empty API Specs (no resources). APIKit generates mule configs with the main flow but no resource flows.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)