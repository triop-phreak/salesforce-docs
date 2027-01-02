---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f697f529a38655fe956a7314b977b405a483ac554dade0081ef818c4bbc83294
title: APIKit for SOAP 1.2.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.2.0.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.2.0
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b2ae7c8910bc1086c6e714723810a011d9ee007025c4ba22ff48c405a5a33c5e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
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
