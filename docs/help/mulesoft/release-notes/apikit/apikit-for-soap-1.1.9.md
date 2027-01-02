---
product: Release Notes
version: master
---

# APIkit for SOAP 1.1.9 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**January 28, 2019**

This version of APIkit for SOAP includes bug fixes.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.1.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr></tbody></table>

## Issues Fixed in this Release

- Fixed issue where APIKit was not propagating the variables and attributes set in the flow
  preventing to set a dynamic HTTP status code.  
  The status code is now reachable using the variable `protocolHeader`.

- Fixed issue where the SOAP Router was not validating headers.

## See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

- [Known Issues](https://help.salesforce.com/s/issues)
