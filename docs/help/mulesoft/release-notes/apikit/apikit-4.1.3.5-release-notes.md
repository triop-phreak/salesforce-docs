---
product: Release Notes
version: master
---

# APIkit Module 1.3.5 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**August 21, 2019**

## What’s New

This release focused on bug fixes.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

## Bug Fixes

- Fixed issue where the encoded URI parameter returned `APIKIT:NOT_FOUND`.

- Fixed issue causing an `Illegal characater <:>` error in Windows.

- Fixed issue where handling form-data dropped everything after the first space in a filename.

- Fixed issue where, while validating a multipart payload, APIkit changed the boundary in the
  validated payload, even when no modification to any part was being done.

- Fixed issue where API console was not fully limiting the resources in its base path.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
