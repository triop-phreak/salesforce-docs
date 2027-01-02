---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dc9eced17e4fd17aace6999d23a74582dbaa1483bfbee15145dc594edbc02898
title: APIkit Mule4-1.1.9 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.9-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.9-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f5397bfe9564ba0a5d312c1ec26553f34cc3bf28fc0353660ff907764394aaf7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Mule4-1.1.9 Release Notes

**October 11, 2018**

## [](#whats-new)What’s New

There are no new features in this version. There are just a few enhancements and bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later
- Java Parser RAML 1.0 v1.0.20
- Java Parser RAML 0.8 v0.8.22
- API Console 4.2.0

## [](#fixed-in-the-release)Fixed in the Release

- APIkit negatively impacting performance.
- Scaffolder generates files as resource::G:A:V:file.xml and should be file.xml
- Issue when scaffolding two apis in one mule app.
- `mule-apikit-module` 1.1.10 is not in the maven repository.

## [](#enhancements-in-this-release)Enhancements in this release

- Update scaffolder to support new semantics for referencing resources.
- Remediate vulnerabilities detected by NexusIQ.
- Release APIKit with APISync as Beta.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)