---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ab53fcff03ce5b31f19896eb50b27373c37415f1388bd171ea826cc852bd890
title: APIkit Mule4-1.1.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 14938dfef099e202e033d6607bdb7783a1e6c9f421711e50f179b3777a7f331d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Mule4-1.1.1 Release Notes

**March 12, 2018**

## [](#whats-new)What’s New

There are no new features in this version. There are just a few enhancements and bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.1 and later
- Anypoint Studio 7.1.1 and later
- Java Parser RAML 1.0 v1.0.19
- Java Parser RAML 0.8 v0.8.22
- API Console 4.2.0

## [](#fixed-in-the-release)Fixed in the Release

- BaseUri was incorrectly rewritten on CloudHub (APIKIT-1208)
- Upgraded Jackson library to 2.9.4.

GitHub RAML Java Parser issues fixed in this release:

- RAML parser validates additional properties before explicit ones. #468
- StackOverflowError parsing RAML with recursion. #460
- Global context is not taken into account when parsing libraries. RP-273 and #457
- NPE when parsing RAML files containing included fragments that reference types defined in the root RAML. RP-253 and #453
- Invalid reference when using a resourceType fragment that implements a trait which uses a type defined in the root RAML. #454
- Disabling Default Typing in ObjectMappers. #473

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)