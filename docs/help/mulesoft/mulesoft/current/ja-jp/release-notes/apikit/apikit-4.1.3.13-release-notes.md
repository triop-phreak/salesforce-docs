---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 182ca65f95947982d104f1036a83c44dac6ee34e3a4e6b498eea76c7ccb16489
title: APIkit Module 1.3.13 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.3.13-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.3.13-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41dfe0dec3659c352640aabfc25b9c66d6f3dd814e82a2a125b127dffb49c161
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Module 1.3.13 for Mule 4 Release Notes

**July 2, 2020**

## [](#whats-new)What’s New

- APIKit can now resolve parameter validation with leading zeros.
- Introduced clearer error messages for parsing OAS 3.0 specifications.
- Anypoint API console v6.0.61.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.3 and later.
- Anypoint Studio 7.2.0 and later.

## [](#fixed-issues)Fixed issues

- Fixed issue in which a long URI parameter with leading zeros was not being validated by APIKit.
- APIKit with AMF parser no longer returns a wrong position and column number when a payload doesn’t match the RAML pattern.
- Remove local packages that are exported by the runtime.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)