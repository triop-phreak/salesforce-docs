---
product: Release Notes
version: master
---

# APIKit for SOAP 1.2.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**May 28, 2019**

This version of APIkit for SOAP includes the capability to set custom prefixes for the namespaces of
the XML responses and bug fixes.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.1.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr></tbody></table>

## Enhancements

- Added the capability to change namespaces prefixes on APIKit for SOAP responses

## Issues Fixed in this Release

- Fixed issue when payload set in an `on error propagate` for a SOAP Fault wasn’t returned to the
  caller.

- Fixed issue when `SOAPRouter` was not trowing any error and did not go in to the error handling
  block.

- Fixed issue when APIKit soap did not support simple type message parts on operations.

## See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

- [Known Issues](https://help.salesforce.com/s/issues)
