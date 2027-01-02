---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9e15bdfae31b562e1e3ea3112142b929cf21ae5fd35e4985f8f4e5c5399088e
title: APIkit for SOAP 1.1.9 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.1.9.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.1.9
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b910c03025be7e7fe76fee48de2725769f2e82c9d4a1723da899500885b58097
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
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
