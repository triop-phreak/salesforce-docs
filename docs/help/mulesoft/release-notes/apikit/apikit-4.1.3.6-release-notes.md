---
product: Release Notes
version: master
---

# APIkit Module 1.3.6 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**September 2, 2019**

## What’s New

You can now fully disable the APIKit console by setting `apikit.console.disabled` system property to
`true`.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

## Fixed Issues

- Fixed issue where the `MessageProcessor` subflow exceptions are not correctly propagated to the
  APIkit main flow.

- Fixed issue where APIkit AMF validation is only reporting the first error.

- Fixed issue with RAML 0.8 in Windows machines.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
