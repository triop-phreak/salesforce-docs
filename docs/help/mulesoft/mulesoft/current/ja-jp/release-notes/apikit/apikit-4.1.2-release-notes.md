---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1856496e21740b4439c7bd883fbf61e66fa286950bd304337d7a024ba199fc7a
title: APIkit Mule4-1.1.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fe0efe64bf1d045d628fa4d1dff5c3105175c1f38bc5408ce042b37dd6c056cf
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Mule4-1.1.2 Release Notes

**May 2, 2018**

## [](#whats-new)What’s New

There are no new features in this version. There are just a few enhancements and bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.1.2 and later
- Java Parser RAML 1.0 v1.0.20
- Java Parser RAML 0.8 v0.8.22
- API Console 4.2.0

## [](#fixed-in-the-release)Fixed in the Release

- URI params should be exposed as variables. (APIKIT-1242)
- APIKit unable to parse and validate JSON against schema referenced using $ref at design time. (APIKIT-1225)
- When validating JSON against RAML, there is no obvious way to identify the failing element. (APIKIT-1222)

GitHub RAML Java parser issues fixed in this release:

- Datetime with RFC3339 validates invalid examples. #470
- Get more verbose output when validation fails due to maxLength. #476
- Improve error feedback when a type is invalid. #482
- Incorrect merging of properties when extending from a type. #488
- JSON schema validation error is not precise when using a not normalized URI in a $ref. #474
- Upgrade Jackson to 2.9.5 in v2. #484
- validate() in TypeDeclaration doesn’t work as expected when validating a blank space. #485

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)