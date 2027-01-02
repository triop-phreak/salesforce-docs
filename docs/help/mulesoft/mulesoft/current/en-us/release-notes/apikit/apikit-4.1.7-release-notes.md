---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c1db66060cb5a7dbfdf566869e50d591bb8958bed9f13fe68649d2485646ea3a
title: APIkit Mule4-1.1.7 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.7-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.7-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f47fd726c9b5aeac16ab5ae06f93587e9bc9225d1f581fd68152cf67dfc2a5fb
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Mule4-1.1.7 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**August 29, 2018**

## What’s New

There are no new features in this version. There are just a few enhancements and bug fixes.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

- Java Parser RAML 1.0 v1.0.20

- Java Parser RAML 0.8 v0.8.22

- API Console 4.2.0

## Fixed in the Release

- APIKit validations don’t display the field.

- APIkit not using example from raml.

- SE-8909: Content type not allowed in flow mapping for APIKit.

- SE-8900: skipNullOn="everywhere" causing issues java.nio.charset.IllegalCharsetNameException on
  Windows

- 'content-type' is not accepted as valid flow-mapping attribute.

- Metadata for Attributes communicates everything as nullable.

- NPE in APIKit Metadata when no RAML is specified.

## Enhancements in this release

- Scaffolder duplicates flows if there are in a different xml where the api router lives

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
