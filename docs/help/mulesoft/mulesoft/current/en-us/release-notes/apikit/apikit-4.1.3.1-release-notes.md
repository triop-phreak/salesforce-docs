---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 48eeaf73fba28b2cfd22ad774dda62f9fe090752371a6976d7793c47545731d9
title: APIkit Module 1.3.1 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.3.1-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.3.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 80ab0e35aae3775aa00ae7776caceb105ef155af1aa3ca890e1ac1edb05f633d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Module 1.3.1 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**May 24, 2019**

## What’s New

This release focused on bug fixes.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

## Bug Fixes

- Fixed issue causing `Invalid URI` message when using absolute `includes` from files in subfolders.

- Fixed issue when flow names were generated with charset content.

- Fixed issue when schemas (JSON or XML) referenced from other schemas in a RAML file were not being
  considered.

- Fixed `apikit.exception.NotAcceptableException` when using charset in OAS response types.

- Fixed issue when APIKit returned 404 for URL with colons (`:`).

- Fixed issue where APIKit did not send an error response when a request leads to an exception.

## Improvements

- Support JSON and XML files as form parameters

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
