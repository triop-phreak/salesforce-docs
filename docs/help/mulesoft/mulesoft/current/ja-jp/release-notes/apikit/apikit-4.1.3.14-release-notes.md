---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c045324e892190c9f5bc3dc9a93fb48b77d98e88c0f555acdb2cdf1a5d603d44
title: APIkit Module 1.3.14 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.3.14-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.3.14-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3dbf3ed20755eca215411c238f83af622360b9457a1e7d8c0ca1259faa7e6d7a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Module 1.3.14 for Mule 4 Release Notes

**August 11, 2020**

## [](#whats-new)What’s New

This release is focused on bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.5 and later
- Anypoint Studio 7.2.0 and later

## [](#fixed-issues)Fixed issues

- Fixed an issue in which the APIKit router failed when both the space(`%20`) and colon(`:`) characters value existed in the URI parameter.
- Fixed an issue in which an APIkit project built from a RAML specification gets a `500 Server Error` reponse from a POST method instead of the expected `405 method not allowed` response.
- Fixed issue in which APIkit returned `No enum constant org.mule.apikit.model.ActionType.LINK` instead of `Method not allowed`.
- Fixed issue in which Mule 4 API Console still pointed to `localhost`.
- Fixed `AMF-SCHEDULER` issue during CloudHub deployments.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)