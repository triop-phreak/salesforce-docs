---
product: Release Notes
version: master
---

# APIkit Module 1.3.13 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**July 2, 2020**

## What’s New

- APIKit can now resolve parameter validation with leading zeros.

- Introduced clearer error messages for parsing OAS 3.0 specifications.

- Anypoint API console v6.0.61.

## Compatibility

- Mule Runtime 4.1.3 and later.

- Anypoint Studio 7.2.0 and later.

## Fixed issues

- Fixed issue in which a long URI parameter with leading zeros was not being validated by APIKit.

- APIKit with AMF parser no longer returns a wrong position and column number when a payload doesn’t
  match the RAML pattern.

- Remove local packages that are exported by the runtime.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
