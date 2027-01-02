---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e6064cb4899d1a56b21189b663fca3e197f2fa9df774701905ff2e208146aee7
title: APIkit 1.3.0 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.3.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.3.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c2b336914c336aa0dca49e2faa6234c11b8b9bfa551387150dbef9a6549e9a13
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit 1.3.0 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**November 28, 2019**

## What’s New

This release focused on bug fixes.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

## Bug Fixes

- Fixed an issue that is was not validating a RAML specified date time format

- Now a summary is displayed when opening console

- Updated APIKit Console to latest version

- Fixed an issue that does not allow type names that contain dots

- Fixed an issue of the API console that doesn’t work if RAML doesn’t have BaseUri parameter

## Improvements

- The Scaffolding result is now enriched with errors during the processs.

- AMF console updated to lastest version

- Java 11 support on APIKit

- now when Scaffolding empty API Specs (no resources). APIKit generates mule configs with the main
  flow but no resource flows.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
