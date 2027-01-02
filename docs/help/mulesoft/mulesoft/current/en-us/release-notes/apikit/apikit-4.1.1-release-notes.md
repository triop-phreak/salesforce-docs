---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f3958634cf6c69e625a970822a18a84b1c75ec2fc875aec89a6ef5f3a6011548
title: APIkit Mule4-1.1.1 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.1-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a2a3b8be5f390ec20bb811ae6fa482966610c0e447bc99b0a9ecede361a89381
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Mule4-1.1.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**March 12, 2018**

## What’s New

There are no new features in this version. There are just a few enhancements and bug fixes.

## Compatibility

- Mule Runtime 4.1.1 and later

- Anypoint Studio 7.1.1 and later

- Java Parser RAML 1.0 v1.0.19

- Java Parser RAML 0.8 v0.8.22

- API Console 4.2.0

## Fixed in the Release

- BaseUri was incorrectly rewritten on CloudHub (APIKIT-1208)

- Upgraded Jackson library to 2.9.4.

GitHub RAML Java Parser issues fixed in this release:

- RAML parser validates additional properties before explicit ones. #468

- StackOverflowError parsing RAML with recursion. #460

- Global context is not taken into account when parsing libraries. RP-273 and #457

- NPE when parsing RAML files containing included fragments that reference types defined in the root
  RAML. RP-253 and #453

- Invalid reference when using a resourceType fragment that implements a trait which uses a type
  defined in the root RAML. #454

- Disabling Default Typing in ObjectMappers. #473

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
