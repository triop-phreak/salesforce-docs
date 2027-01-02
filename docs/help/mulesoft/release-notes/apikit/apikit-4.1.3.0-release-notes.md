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
